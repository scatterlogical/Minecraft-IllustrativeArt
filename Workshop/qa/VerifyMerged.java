import java.io.IOException;
import java.util.HashSet;
import java.util.zip.CRC32;
import java.util.zip.ZipFile;
import javax.imageio.ImageIO;

// Check the final ZIP64 directory, every CRC and the decoded images with an independent JVM reader.
public final class VerifyMerged {
    private static void verify(String path) throws IOException {
        var names = new HashSet<String>();
        var buffer = new byte[65536];
        int textures = 0;
        try (var archive = new ZipFile(path)) {
            var entries = archive.entries();
            while (entries.hasMoreElements()) {
                var entry = entries.nextElement();
                String key = entry.getName();
                if (!names.add(key)) throw new IOException("Duplicate " + key);
                var checksum = new CRC32();
                long length = 0;
                try (var stream = archive.getInputStream(entry)) {
                    for (int count; (count = stream.read(buffer)) != -1;) {
                        checksum.update(buffer, 0, count);
                        length += count;
                    }
                }
                if (checksum.getValue() != entry.getCrc() || length != entry.getSize()) {
                    throw new IOException("Content mismatch " + key);
                }
                if (key.endsWith(".png") && key.contains("/textures/")) {
                    try (var stream = archive.getInputStream(entry)) {
                        if (ImageIO.read(stream) == null) throw new IOException("Cannot decode " + key);
                    }
                    textures++;
                }
            }
        }
        for (String name : names) {
            if (name.endsWith(".png.mcmeta") && !names.contains(name.substring(0, name.length() - 7))) {
                throw new IOException("Orphaned metadata " + name);
            }
        }
        if (!names.contains("pack.mcmeta") || !names.contains("assets/minecraft/atlases/blocks.json")
                || textures == 0) {
            throw new IOException("Incomplete pack " + path);
        }
        System.out.printf("%s: %,d verified entries and %,d decoded textures%n", path, names.size(), textures);
    }

    public static void main(String[] args) throws IOException {
        if (args.length == 0) throw new IllegalArgumentException("Supply one or more merged ZIP paths");
        ImageIO.setUseCache(false);
        for (String path : args) verify(path);
    }
}
