import java.io.*;
import java.nio.file.*;
import java.util.*;
import java.util.zip.*;
import org.objectweb.asm.*;

// Visit bytecode only. Never load mod classes or run their initializers.
public final class Scan extends ClassVisitor {
    private String jar;
    private String owner;
    private final Set<String> references = new TreeSet<>();
    private final Set<String> signals = new TreeSet<>();

    private Scan(String name) {
        super(Opcodes.ASM9);
        jar = name;
    }

    private static void row(String... fields) {
        for (int i = 0; i < fields.length; i++) fields[i] = fields[i].replaceAll("[\\p{Cntrl}]", " ");
        System.out.println(String.join("\t", fields));
    }

    public void visit(int version, int flags, String name, String signature, String parent, String[] interfaces) {
        owner = name;
        signals.clear();
        references.clear();
        if (parent != null) signals.add(parent);
        Collections.addAll(signals, interfaces);
    }

    private void literal(Object value) {
        if (value instanceof String s && s.length() <= 300 && (s.contains("/") || s.contains(".png"))) {
            references.add(s.replace('\u0001', '*'));
        }
    }

    public FieldVisitor visitField(int flags, String name, String desc, String signature, Object value) {
        literal(value);
        return null;
    }

    public MethodVisitor visitMethod(int flags, String name, String desc, String signature, String[] exceptions) {
        return new MethodVisitor(Opcodes.ASM9) {
            private final Set<String> calls = new TreeSet<>();
            private final Set<String> constants = new LinkedHashSet<>();
            private int prior;
            private void number(int n) {
                prior = n;
                if (n > 0 && n <= 16384 && constants.size() < 48) constants.add(Integer.toString(n));
            }
            public void visitIntInsn(int op, int n) { number(n); }
            public void visitLdcInsn(Object value) {
                literal(value);
                if (value instanceof Integer n) number(n);
            }
            public void visitInvokeDynamicInsn(String method, String type, Handle handle, Object... args) {
                for (Object arg : args) literal(arg);
            }
            public void visitInsn(int op) {
                if (op == Opcodes.IDIV || op == Opcodes.IREM) calls.add("integerArithmetic@" + prior);
                if (op >= Opcodes.ICONST_0 && op <= Opcodes.ICONST_5) number(op - Opcodes.ICONST_0);
            }
            public void visitMethodInsn(int op, String target, String method, String type, boolean itf) {
                if (target.endsWith("/NativeImage") || target.endsWith("/GuiGraphics")
                        || target.endsWith("/LayerDefinition") || target.endsWith("/CubeListBuilder")
                        || target.endsWith("/VertexConsumer") || method.contains("Renderer")
                        || method.startsWith("getQuads") || method.startsWith("blit")
                        || method.equals("getRenderShape") || method.equals("getModelData")
                        || method.contains("registerBlockColor") || method.contains("registerItemColor")) {
                    calls.add(target.substring(target.lastIndexOf('/') + 1) + "." + method);
                }
            }
            public void visitEnd() {
                if (calls.stream().allMatch(c -> c.startsWith("integerArithmetic"))) return;
                row("method", jar, owner, name + desc, String.join(",", calls), String.join(",", constants));
                signals.addAll(calls);
            }
        };
    }

    public void visitEnd() {
        row("class", jar, owner, String.join(",", signals));
        for (String ref : references) row("literal", jar, owner, ref);
    }

    private static void scan(Path file) throws IOException {
        String name = file.getFileName().toString();
        Scan visitor = new Scan(name);
        try (ZipFile zip = new ZipFile(file.toFile())) {
            for (var entry : Collections.list(zip.entries())) {
                String key = entry.getName();
                if (key.endsWith(".jar")) row("nested", name, key);
                if (!key.endsWith(".class")) continue;
                try (var input = zip.getInputStream(entry)) {
                    new ClassReader(input).accept(visitor, ClassReader.SKIP_DEBUG | ClassReader.SKIP_FRAMES);
                } catch (RuntimeException error) {
                    row("error", name, key, error.toString());
                }
            }
        }
    }

    public static void main(String[] args) throws IOException {
        for (String file : Files.readAllLines(Path.of(args[0]))) scan(Path.of(file));
        if (System.out.checkError()) throw new IOException("Cannot write scan");
    }
}
