import {
  listDigestSettings,
  previewDigest,
  updateDigestSettings,
} from "../services/newsletterDigestService.js";

function sendError(res, error, fallback) {
  if (error.status) return res.status(error.status).json({ message: error.message });
  console.error(fallback, error);
  return res.status(500).json({ message: fallback });
}

export async function getDigestSettings(_req, res) {
  try {
    return res.json({ digests: await listDigestSettings() });
  } catch (error) {
    return sendError(res, error, "Unable to load newsletter settings.");
  }
}

export async function saveDigestSettings(req, res) {
  try {
    return res.json({ digest: await updateDigestSettings(req.params.kind, req.body ?? {}) });
  } catch (error) {
    return sendError(res, error, "Unable to save newsletter settings.");
  }
}

export async function getDigestPreview(req, res) {
  try {
    return res.json({ preview: await previewDigest(req.params.kind) });
  } catch (error) {
    return sendError(res, error, "Unable to build the newsletter preview.");
  }
}
