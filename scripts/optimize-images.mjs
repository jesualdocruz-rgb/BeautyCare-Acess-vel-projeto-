import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const inputDir = path.resolve("client/public/source-images");
const outputDir = path.resolve("client/public/assets");
const supportedExtensions = /\.(png|jpe?g|webp|tiff?)$/i;
const maxWidth = 1920;
const quality = 82;

async function optimizeImages() {
  await mkdir(outputDir, { recursive: true });

  let files;
  try {
    files = await readdir(inputDir, { withFileTypes: true });
  } catch (error) {
    if (error.code === "ENOENT") {
      throw new Error(`Diretório de origem não encontrado: ${inputDir}`);
    }
    throw error;
  }

  const images = files
    .filter(file => file.isFile() && supportedExtensions.test(file.name))
    .map(file => file.name);

  if (images.length === 0) {
    console.log(`Nenhuma imagem encontrada em ${inputDir}`);
    return;
  }

  for (const fileName of images) {
    const inputPath = path.join(inputDir, fileName);
    const outputName = `${path.parse(fileName).name}.webp`;
    const outputPath = path.join(outputDir, outputName);

    await sharp(inputPath)
      .rotate()
      .resize({ width: maxWidth, withoutEnlargement: true })
      .webp({ quality, effort: 5 })
      .toFile(outputPath);

    console.log(`✓ ${fileName} -> ${outputName}`);
  }

  console.log(`\n${images.length} imagem(ns) otimizada(s) em ${outputDir}`);
}

optimizeImages().catch(error => {
  console.error("Falha ao otimizar imagens:", error.message);
  process.exitCode = 1;
});
