import { copyFile, mkdir } from "node:fs/promises";

// Only the Pages build includes this download. Capacitor uses `npm run build`.
const directory = new URL("../dist/downloads/", import.meta.url);
await mkdir(directory, { recursive: true });
async function copyIfPresent(source, name) {
  try {
    await copyFile(new URL(source, import.meta.url), new URL(name, directory));
  } catch {
    // The APK is published by the Android workflow after the code is
    // pushed; a Pages build that runs first must not fail for its absence.
    console.warn(`Download not published yet, skipped: ${name}`);
  }
}
await copyIfPresent("../downloads/Vela-2.11.1.apk", "Vela-2.11.1.apk");
// Keep the final old-certificate download available for legacy installations.
await copyFile(
  new URL("../downloads/Vela-2.10.1.apk", import.meta.url),
  new URL("Vela-2.10.1.apk", directory),
);
