import site from '../config/site.json';

export function whatsappUrl(text) {
  const url = `https://wa.me/${site.whatsapp}`;
  return text ? `${url}?text=${encodeURIComponent(text)}` : url;
}
