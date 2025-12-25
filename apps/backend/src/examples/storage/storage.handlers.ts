import { Context } from 'hono';
import { Bindings } from '../../index';

// ------------------------------------------------------------
// Storage Example - R2 File Operations Handlers
// ------------------------------------------------------------

/**
 * このファイルはCloudflare R2ストレージを使った
 * ファイル操作の実装例を提供します。
 *
 * 主な機能:
 * - マルチパートファイルアップロード
 * - R2バケット操作
 * - ファイルメタデータ管理
 */

/**
 * POST /examples/storage/upload
 * ファイルアップロード例 - R2への画像・ドキュメント保存
 */
export async function uploadFileHandler(c: Context<{ Bindings: Bindings }>) {
  try {
    const formData = await c.req.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return c.json({ error: 'No file provided' }, 400);
    }

    // ファイル名の生成（タイムスタンプ + ランダム文字列）
    const timestamp = Date.now();
    const extension = file.name.split('.').pop();
    const fileName = `upload-${timestamp}-${Math.random().toString(36).substring(2, 8)}.${extension}`;
    const key = `uploads/${fileName}`;

    // R2にファイルをアップロード
    const arrayBuffer = await file.arrayBuffer();
    await c.env.BUCKET.put(key, arrayBuffer, {
      customMetadata: {
        originalName: file.name,
        uploadedAt: new Date().toISOString(),
        contentType: file.type,
      },
    });

    // 公開URLを生成（実際の環境では独自ドメインを設定）
    const publicUrl = `https://pub-your-bucket.r2.dev/${key}`;

    return c.json({
      success: true,
      fileName,
      fileSize: file.size,
      contentType: file.type,
      url: publicUrl,
    });
  } catch (error) {
    console.error('File upload error:', error);
    return c.json({ error: 'Upload failed' }, 500);
  }
}

/**
 * GET /examples/storage/files
 * ファイル一覧取得例 - R2バケット内のファイル一覧
 */
export async function listFilesHandler(c: Context<{ Bindings: Bindings }>) {
  try {
    const objects = await c.env.BUCKET.list({
      prefix: 'uploads/',
      limit: 100,
    });

    const files = objects.objects.map((object: any) => ({
      key: object.key,
      size: object.size,
      lastModified: object.uploaded.toISOString(),
      contentType: object.customMetadata?.contentType,
    }));

    return c.json({ files });
  } catch (error) {
    console.error('File list error:', error);
    return c.json({ error: 'Failed to list files' }, 500);
  }
}

/**
 * DELETE /examples/storage/:fileName
 * ファイル削除例 - R2からのファイル削除
 */
export async function deleteFileHandler(c: Context<{ Bindings: Bindings }>) {
  try {
    const fileName = c.req.param('fileName');
    const key = `uploads/${fileName}`;

    // ファイルが存在するかチェック
    const object = await c.env.BUCKET.head(key);
    if (!object) {
      return c.json({ error: 'File not found' }, 404);
    }

    // ファイルを削除
    await c.env.BUCKET.delete(key);

    return c.json({
      success: true,
      fileName,
    });
  } catch (error) {
    console.error('File delete error:', error);
    return c.json({ error: 'Failed to delete file' }, 500);
  }
}
