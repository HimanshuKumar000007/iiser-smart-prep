const crypto = require('crypto');

const cloudName = process.env.CLOUDINARY_CLOUD_NAME || '';
const apiKey = process.env.CLOUDINARY_API_KEY || '';
const apiSecret = process.env.CLOUDINARY_API_SECRET || '';

const authHeader = 'Basic ' + Buffer.from(`${apiKey}:${apiSecret}`).toString('base64');

/**
 * Upload an image or file buffer / base64 string to Cloudinary
 * @param {string} file - Base64 data URI, remote URL, or local file
 * @param {object} options - Optional params (e.g., folder, public_id, tags)
 */
async function upload(file, options = {}) {
  const timestamp = Math.round(Date.now() / 1000);
  const params = { timestamp, ...options };

  // Sort and build signature string
  const sortedKeys = Object.keys(params).sort();
  const signatureString = sortedKeys.map(k => `${k}=${params[k]}`).join('&') + apiSecret;
  const signature = crypto.createHash('sha1').update(signatureString).digest('hex');

  const formData = new URLSearchParams();
  formData.append('file', file);
  formData.append('api_key', apiKey);
  formData.append('signature', signature);
  for (const [k, v] of Object.entries(params)) {
    formData.append(k, v);
  }

  const resourceType = options.resource_type || 'image';
  const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/${resourceType}/upload`, {
    method: 'POST',
    body: formData
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error?.message || 'Cloudinary upload failed');
  }
  return data;
}

/**
 * Delete a resource from Cloudinary
 * @param {string} publicId - The public ID of the resource
 * @param {object} options - Optional params (e.g., resource_type)
 */
async function destroy(publicId, options = {}) {
  const timestamp = Math.round(Date.now() / 1000);
  const resourceType = options.resource_type || 'image';
  const signatureString = `public_id=${publicId}&timestamp=${timestamp}${apiSecret}`;
  const signature = crypto.createHash('sha1').update(signatureString).digest('hex');

  const formData = new URLSearchParams();
  formData.append('public_id', publicId);
  formData.append('timestamp', timestamp);
  formData.append('api_key', apiKey);
  formData.append('signature', signature);

  const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/${resourceType}/destroy`, {
    method: 'POST',
    body: formData
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error?.message || 'Cloudinary deletion failed');
  }
  return data;
}

/**
 * Get account usage statistics
 */
async function getUsage() {
  const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/usage`, {
    headers: { Authorization: authHeader }
  });
  return response.json();
}

/**
 * List resources
 */
async function listResources(options = {}) {
  const resourceType = options.resource_type || 'image';
  const query = options.max_results ? `?max_results=${options.max_results}` : '';
  const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/resources/${resourceType}${query}`, {
    headers: { Authorization: authHeader }
  });
  return response.json();
}

/**
 * Create a folder
 * @param {string} folderPath - Folder name or nested path
 */
async function createFolder(folderPath) {
  const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/folders/${folderPath}`, {
    method: 'POST',
    headers: { Authorization: authHeader }
  });
  return response.json();
}

/**
 * Delete a folder
 * @param {string} folderPath - Folder name or path
 */
async function deleteFolder(folderPath) {
  const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/folders/${folderPath}`, {
    method: 'DELETE',
    headers: { Authorization: authHeader }
  });
  return response.json();
}

/**
 * List folders
 */
async function listFolders() {
  const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/folders`, {
    headers: { Authorization: authHeader }
  });
  return response.json();
}

module.exports = {
  upload,
  destroy,
  getUsage,
  listResources,
  createFolder,
  deleteFolder,
  listFolders,
  config: {
    cloudName,
    apiKey,
    apiSecret
  }
};
