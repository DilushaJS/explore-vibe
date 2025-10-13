import fs from "fs";
import path from "path";

export function getGalleryImages() {
  const galleryDir = path.join(process.cwd(), "public/images/gallery");
  const files = fs.readdirSync(galleryDir);

  const images = files.filter((file) => /\.(jpe?g|png|gif|webp)$/i.test(file));
  return images.map((file) => `/images/gallery/${file}`);
}