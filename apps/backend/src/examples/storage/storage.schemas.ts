import { z } from '@hono/zod-openapi';

// ------------------------------------------------------------
// Storage Example - R2 File Operations Sample Implementation
// ------------------------------------------------------------

/**
 * このファイルはCloudflare R2ストレージを使った
 * ファイル操作の実装例を提供します。
 *
 * 含まれる機能:
 * - ファイルアップロード
 * - ファイル一覧・削除
 * - メタデータ管理
 */

export const FileUploadResponseSchema = z
  .object({
    success: z.boolean().openapi({
      description: 'Upload success status',
      example: true,
    }),
    fileName: z.string().openapi({
      description: 'Uploaded file name',
      example: 'image-1640995200000.jpg',
    }),
    fileSize: z.number().openapi({
      description: 'File size in bytes',
      example: 1024000,
    }),
    contentType: z.string().openapi({
      description: 'File MIME type',
      example: 'image/jpeg',
    }),
    url: z.string().openapi({
      description: 'Public URL for the file',
      example: 'https://pub-abc123.r2.dev/uploads/image-1640995200000.jpg',
    }),
  })
  .openapi('FileUploadResponse');

export const FileListResponseSchema = z
  .object({
    files: z.array(
      z.object({
        key: z.string().openapi({
          description: 'File key in R2',
          example: 'uploads/image-1640995200000.jpg',
        }),
        size: z.number().openapi({
          description: 'File size in bytes',
          example: 1024000,
        }),
        lastModified: z.string().openapi({
          description: 'Last modified timestamp',
          example: '2024-01-01T12:00:00Z',
        }),
        contentType: z.string().optional().openapi({
          description: 'File MIME type',
          example: 'image/jpeg',
        }),
      })
    ),
  })
  .openapi('FileListResponse');

export const FileDeleteResponseSchema = z
  .object({
    success: z.boolean().openapi({
      description: 'Delete success status',
      example: true,
    }),
    fileName: z.string().openapi({
      description: 'Deleted file name',
      example: 'image-1640995200000.jpg',
    }),
  })
  .openapi('FileDeleteResponse');

export type FileUploadResponse = z.infer<typeof FileUploadResponseSchema>;
export type FileListResponse = z.infer<typeof FileListResponseSchema>;
export type FileDeleteResponse = z.infer<typeof FileDeleteResponseSchema>;
