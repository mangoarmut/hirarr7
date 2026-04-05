import sharp from 'sharp';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';

// Simulating Cloudflare R2 Bucket
const UPLOAD_DIR = path.join(process.cwd(), 'public', 'uploads');

if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

/**
 * Converts an image buffer to WebP format and saves it to the simulated R2 bucket.
 * @param buffer The image buffer
 * @param originalName The original file name
 * @returns The public URL of the saved WebP image
 */
export async function uploadImageToR2(buffer: Buffer, originalName: string): Promise<string> {
  const hash = crypto.randomBytes(8).toString('hex');
  const fileName = `${hash}.webp`;
  const filePath = path.join(UPLOAD_DIR, fileName);

  // Convert to WebP and save
  await sharp(buffer)
    .webp({ quality: 80 })
    .toFile(filePath);

  // Return the public URL
  return `/uploads/${fileName}`;
}
