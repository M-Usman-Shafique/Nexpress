// app/utils/commentUtils.js
export function decodeBase64Id(base64Id) {
    const decoded = atob(base64Id);
    const matches = decoded.match(/post:(\d+)/);
    return matches ? parseInt(matches[1], 10) : null;
  }