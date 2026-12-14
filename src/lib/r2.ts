import { S3Client, PutObjectCommand, DeleteObjectCommand } from '@aws-sdk/client-s3';

function getR2Config() {
  return {
    accountId: process.env.R2_ACCOUNT_ID?.trim(),
    accessKeyId: process.env.R2_ACCESS_KEY_ID?.trim(),
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY?.trim(),
    bucketName: process.env.R2_BUCKET_NAME?.trim(),
    publicUrl: process.env.R2_PUBLIC_URL?.trim(),
  };
}

export function isR2Configured(): boolean {
  const { accountId, accessKeyId, secretAccessKey, bucketName, publicUrl } = getR2Config();
  return Boolean(accountId && accessKeyId && secretAccessKey && bucketName && publicUrl);
}

let s3ClientInstance: S3Client | null = null;
let cachedEndpoint: string | undefined;

export function getR2Client(): S3Client {
  const { accountId, accessKeyId, secretAccessKey } = getR2Config();

  if (!isR2Configured() || !accountId || !accessKeyId || !secretAccessKey) {
    throw new Error(
      'Cloudflare R2 is not configured. Please set R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET_NAME, and R2_PUBLIC_URL in your environment.'
    );
  }

  const endpoint = `https://${accountId}.r2.cloudflarestorage.com`;

  if (!s3ClientInstance || cachedEndpoint !== endpoint) {
    cachedEndpoint = endpoint;
    s3ClientInstance = new S3Client({
      region: 'auto',
      endpoint,
      credentials: {
        accessKeyId,
        secretAccessKey,
      },
      // Disable automatic CRC32 request/response checksums for Cloudflare R2 compatibility on Workers
      requestChecksumCalculation: 'WHEN_REQUIRED',
      responseChecksumValidation: 'WHEN_REQUIRED',
    });
  }

  return s3ClientInstance;
}

export async function uploadToR2(
  buffer: Buffer | Uint8Array,
  key: string,
  contentType: string
): Promise<string> {
  const { bucketName, publicUrl } = getR2Config();
  const client = getR2Client();

  await client.send(
    new PutObjectCommand({
      Bucket: bucketName!,
      Key: key,
      Body: buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer),
      ContentType: contentType,
    })
  );

  const normalizedBaseUrl = publicUrl!.replace(/\/+$/, '');
  return `${normalizedBaseUrl}/${key}`;
}

export async function deleteFromR2(key: string): Promise<void> {
  const { bucketName } = getR2Config();
  const client = getR2Client();

  await client.send(
    new DeleteObjectCommand({
      Bucket: bucketName!,
      Key: key,
    })
  );
}
