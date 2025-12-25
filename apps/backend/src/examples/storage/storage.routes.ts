import { OpenAPIHono, createRoute } from '@hono/zod-openapi';
import { z } from '@hono/zod-openapi';
import { Bindings } from '../../index';
import {
  FileUploadResponseSchema,
  FileListResponseSchema,
  FileDeleteResponseSchema,
} from './storage.schemas';
import {
  uploadFileHandler,
  listFilesHandler,
  deleteFileHandler,
} from './storage.handlers';

// ------------------------------------------------------------
// Storage Example - R2 File Operations Routes
// ------------------------------------------------------------

/**
 * このファイルはCloudflare R2ストレージを使った
 * ファイル操作のルート定義例を提供します。
 *
 * 含まれる機能:
 * - ファイルアップロードエンドポイント
 * - ファイル一覧・削除エンドポイント
 * - OpenAPI仕様書自動生成
 */

const storage = new OpenAPIHono<{ Bindings: Bindings }>();

// POST /examples/storage/upload - File upload (ファイルアップロード例)
const uploadFileRoute = createRoute({
  method: 'post',
  path: '/upload',
  request: {
    body: {
      content: {
        'multipart/form-data': {
          schema: {
            type: 'object',
            properties: {
              file: {
                type: 'string',
                format: 'binary',
                description: 'File to upload',
              },
            },
            required: ['file'],
          },
        },
      },
    },
  },
  responses: {
    200: {
      description: 'File uploaded successfully',
      content: { 'application/json': { schema: FileUploadResponseSchema } },
    },
    400: {
      description: 'Bad request - no file provided',
    },
    500: {
      description: 'Server error during upload',
    },
  },
  tags: ['Storage Examples'],
});

// GET /examples/storage/files - List files (ファイル一覧取得例)
const listFilesRoute = createRoute({
  method: 'get',
  path: '/files',
  responses: {
    200: {
      content: { 'application/json': { schema: FileListResponseSchema } },
      description: 'Files retrieved successfully',
    },
    500: {
      description: 'Server error during file listing',
    },
  },
  tags: ['Storage Examples'],
});

// DELETE /examples/storage/:fileName - Delete file (ファイル削除例)
const deleteFileRoute = createRoute({
  method: 'delete',
  path: '/{fileName}',
  request: {
    params: z.object({
      fileName: z.string().openapi({
        description: 'File name to delete',
        example: 'upload-1640995200000-abc123.jpg',
      }),
    }),
  },
  responses: {
    200: {
      content: { 'application/json': { schema: FileDeleteResponseSchema } },
      description: 'File deleted successfully',
    },
    404: {
      description: 'File not found',
    },
    500: {
      description: 'Server error during file deletion',
    },
  },
  tags: ['Storage Examples'],
});

storage.openapi(uploadFileRoute, uploadFileHandler);
storage.openapi(listFilesRoute, listFilesHandler);
storage.openapi(deleteFileRoute, deleteFileHandler);

export { storage };
