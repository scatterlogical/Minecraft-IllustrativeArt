import com.mojang.blaze3d.platform.NativeImage;
import java.io.IOException;
import java.nio.ByteBuffer;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Arrays;
import java.util.HashSet;
import java.util.zip.ZipFile;

// Use the installed client classes, including the platform-native STB decoder. No window or game launch.
public final class Decode {
    private static long check(Path pack, HashSet<String> names) throws IOException {
        long pixels = 0;
        try (ZipFile archive = new ZipFile(pack.toFile())) {
            var entries = archive.entries();
            while (entries.hasMoreElements()) {
                var entry = entries.nextElement();
                String name = entry.getName();
                if (!name.endsWith(".png") || !name.contains("/textures/")) continue;
                if (!names.add(name)) throw new IOException("Duplicate texture " + name);
                try (var stream = archive.getInputStream(entry)) {
                    byte[] data = stream.readNBytes(24);
                    var header = ByteBuffer.wrap(data);
                    try (var input = archive.getInputStream(entry); NativeImage image = NativeImage.read(input)) {
                        int width = image.getWidth();
                        int height = image.getHeight();
                        if (width != header.getInt(16) || height != header.getInt(20)) {
                            throw new IOException("Unexpected decoded size");
                        }
                        pixels += (long) width * height;
                    }
                } catch (Exception failure) {
                    throw new IOException(pack + " " + name, failure);
                }
            }
        }
        if (pixels == 0) throw new IOException("No textures found in " + pack);
        return pixels;
    }

    public static void main(String[] args) throws IOException {
        var previous = new HashSet<String>();
        for (String density : Arrays.asList("64x", "128x")) {
            var names = new HashSet<String>();
            long pixels = 0;
            try (var stream = Files.list(Path.of(args[0], density))) {
                String suffix = "-" + density + ".zip";
                var files = stream.filter(path -> path.getFileName().toString().endsWith(suffix)).sorted().toList();
                for (Path pack : files) pixels += check(pack, names);
                System.out.printf("%s %d packs, %d textures, %d pixels%n", density, files.size(), names.size(), pixels);
            }
            if (names.isEmpty() || (!previous.isEmpty() && !previous.equals(names))) {
                throw new IOException("Missing or different texture sets");
            }
            previous = names;
        }
    }
}
