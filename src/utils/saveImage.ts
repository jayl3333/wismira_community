/**
 * Generic image download utility.
 *
 * Attempts to download an image from a URL via fetch + blob.
 * Falls back gracefully when the image is cross-origin and
 * the server does not permit CORS.
 *
 * Usage:
 *   await saveImage("https://example.com/photo.jpg", "my-photo.jpg");
 *
 * Returns: { success: boolean; message: string }
 */

export interface SaveImageResult {
  success: boolean;
  message: string;
}

/**
 * Save an image from a URL to the local filesystem.
 *
 * Strategy:
 * 1. Try fetch + blob download (works for same-origin and CORS-enabled URLs).
 * 2. If fetch fails with a network/CORS error, fall back to opening the image
 *    in a new tab (the user can right-click → Save As).
 * 3. If fallback also fails, return an error message for the user.
 */
export async function saveImage(
  url: string,
  filename: string,
): Promise<SaveImageResult> {
  try {
    // Attempt 1: fetch + blob → download link
    const response = await fetch(url, { mode: "cors" });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const blob = await response.blob();
    const blobUrl = URL.createObjectURL(blob);

    const anchor = document.createElement("a");
    anchor.href = blobUrl;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(blobUrl);

    return { success: true, message: "图片已保存" };
  } catch (_err) {
    // Attempt 2: cross-origin fallback — open in new tab
    try {
      const win = window.open(url, "_blank");
      if (!win) {
        return {
          success: false,
          message: "图片跨域，请右键另存为图片（弹窗被拦截，请允许弹窗后重试）",
        };
      }
      return {
        success: false,
        message: "图片跨域，请右键另存为图片（已在新标签页打开）",
      };
    } catch (_fallbackErr) {
      return {
        success: false,
        message: "图片跨域，请右键另存为图片",
      };
    }
  }
}

/**
 * Quick check: can this URL be fetched via CORS?
 * (Used to decide whether to show the "save" button as primary or secondary.)
 */
export async function canFetchImage(url: string): Promise<boolean> {
  try {
    const res = await fetch(url, { method: "HEAD", mode: "cors" });
    return res.ok;
  } catch {
    return false;
  }
}
