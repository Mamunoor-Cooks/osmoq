// Shrinks a chosen picture in the browser. Redrawing it also drops hidden details such as where it was taken.
export async function readPhoto(file, max) {
  if (!file.type.startsWith('image/')) throw new Error('Please choose a picture file.');
  if (file.size > 20_000_000) throw new Error('That picture is too big. Choose one under 20 MB.');
  let bitmap;
  try { bitmap = await createImageBitmap(file); } catch { throw new Error('This browser can’t open that picture. Try a JPG or PNG.'); }
  const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  const ctx = canvas.getContext('2d');
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const webp = canvas.toDataURL('image/webp', 0.8);
  if (webp.startsWith('data:image/webp')) return webp;
  ctx.globalCompositeOperation = 'destination-over'; // JPEG has no transparency, so put white behind
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', 0.8);
}
