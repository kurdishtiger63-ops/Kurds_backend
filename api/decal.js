const { decodeFile, fetchAsset } = require("../lib/rbxm");

function findImage(nodes) {
  for (const n of nodes) {
    const v = n.p && (n.p.Texture || n.p.TextureID || n.p.TextureId || n.p.Image);
    if (v) {
      const m = String(v).match(/\d+/);
      if (m) return Number(m[0]);
    }
    if (n.ch && n.ch.length) {
      const r = findImage(n.ch);
      if (r) return r;
    }
  }
  return null;
}

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  try {
    const id = Number(req.query.id);
    if (!id || id <= 0) {
      res.status(400).json({ ok: false, error: "Missing or invalid id" });
      return;
    }
    const key = req.headers["x-roblox-key"];
    const buf = await fetchAsset(id, key);
    const roots = decodeFile(buf);
    const image = findImage(roots) || id;
    res.status(200).json({ ok: true, image });
  } catch (e) {
    res.status(200).json({ ok: false, error: String((e && e.message) || e) });
  }
};
