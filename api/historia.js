// POST /api/historia { imagen: "/historias/<archivo>.jpg" } → publica la imagen como historia de Instagram.
// Solo acepta imágenes alojadas en la propia web (carpeta public/historias).
import { checkAuth, publishStoryInstagram } from "./_lib/meta.js";

export const config = { maxDuration: 60 };

export default async function handler(req, res) {
  if (!checkAuth(req, res)) return;
  if (req.method !== "POST") return res.status(405).json({ error: "Método no permitido" });
  const { imagen } = req.body || {};
  if (!/^\/historias\/[a-z0-9-]+\.jpg$/i.test(String(imagen || ""))) {
    return res.status(400).json({ error: "Imagen no permitida" });
  }
  const site = process.env.SITE_URL || `https://${req.headers.host}`;
  try {
    const id = await publishStoryInstagram(site + imagen);
    res.status(200).json({ ok: true, id });
  } catch (e) {
    res.status(500).json({ ok: false, error: e.message });
  }
}
