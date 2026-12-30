import com.google.gson.JsonParser;
import com.mojang.blaze3d.platform.NativeImage;
import java.io.IOException;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.nio.ByteBuffer;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Arrays;
import java.util.HashSet;
import java.util.Optional;
import java.util.zip.ZipFile;
import net.minecraft.network.chat.Component;
import net.minecraft.server.packs.FilePackResources;
import net.minecraft.server.packs.PackLocationInfo;
import net.minecraft.server.packs.PackType;
import net.minecraft.server.packs.repository.PackSource;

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

    private static void combined(Path folder) throws IOException {
        var previous = new HashSet<String>();
        for (String density : Arrays.asList("64x", "128x")) {
            var file = folder.resolve("Scatternauts-Illustrated-" + density + ".zip");
            var names = new HashSet<String>();
            long pixels = check(file, names);
            if (!previous.isEmpty() && !previous.equals(names)) throw new IOException("Combined paths differ");
            previous = names;
            var location = new PackLocationInfo("file/" + file.getFileName(), Component.literal(density),
                    PackSource.DEFAULT, Optional.empty());
            try (var pack = new FilePackResources.FileResourcesSupplier(file).openPrimary(location)) {
                // Check the JSON fields without initializing chat codecs or the mod loading lifecycle.
                try (var stream = pack.getRootResource("pack.mcmeta").get();
                     var reader = new InputStreamReader(stream, StandardCharsets.UTF_8)) {
                    var meta = JsonParser.parseReader(reader).getAsJsonObject().getAsJsonObject("pack");
                    if (meta.get("pack_format").getAsInt() != 34
                            || !meta.get("description").getAsString().contains(density)) {
                        throw new IOException("Bad resource pack metadata");
                    }
                }
                try (var stream = pack.getRootResource("pack.png").get(); var icon = NativeImage.read(stream)) {
                    if (icon.getWidth() != icon.getHeight()) throw new IOException("Non-square pack icon");
                }
                var found = new HashSet<String>();
                var type = PackType.CLIENT_RESOURCES;
                for (String namespace : pack.getNamespaces(type)) {
                    pack.listResources(type, namespace, "textures", (id, supplier) -> {
                        if (id.getPath().endsWith(".png")) found.add("assets/" + namespace + "/" + id.getPath());
                    });
                }
                if (!names.equals(found)) throw new IOException("Client did not discover every texture in " + file);
                System.out.printf("%s: %d textures, %d pixels%n", file.getFileName(), names.size(), pixels);
            }
        }
    }

    public static void main(String[] args) throws IOException {
        if (args.length == 2 && args[1].equals("--scatternauts")) {
            combined(Path.of(args[0]));
            return;
        }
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
