import fs from 'node:fs/promises';
import path from 'node:path';
import { v2 as cloudinary } from 'cloudinary';
import multer from 'multer';

const UPLOAD_DIR = path.resolve(process.cwd(), 'uploads');

export const uploadMiddleware = multer({
  storage: multer.diskStorage({
    destination: async (_req, _file, cb) => {
      await fs.mkdir(UPLOAD_DIR, { recursive: true });
      cb(null, UPLOAD_DIR);
    },
    filename: (_req, file, cb) => {
      const safeName = file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_');
      cb(null, `${Date.now()}-${safeName}`);
    },
  }),
  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB for video/PDF/images
  },
});

export function isCloudinaryConfigured(): boolean {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET
  );
}

export async function processUploadedAsset(
  file: Express.Multer.File,
  resourceType: 'image' | 'video' | 'raw' | 'auto' = 'auto'
): Promise<{ url: string; storage: 'cloudinary' | 'local'; publicId?: string }> {
  if (isCloudinaryConfigured()) {
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
    });

    const result = await cloudinary.uploader.upload(file.path, {
      folder: 'aakash-portfolio',
      resource_type: resourceType,
    });

    // Clean up local temp file after Cloudinary upload
    await fs.unlink(file.path).catch(() => undefined);

    return {
      url: result.secure_url,
      storage: 'cloudinary',
      publicId: result.public_id,
    };
  }

  return {
    url: `/uploads/${path.basename(file.path)}`,
    storage: 'local',
  };
}
