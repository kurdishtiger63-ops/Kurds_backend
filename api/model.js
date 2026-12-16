const { decodeFile, toTree, fetchAsset } = require("../lib/rbxm");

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
    const { tree, count, truncated } = toTree(roots, 400);
    res.status(200).json({ ok: true, tree, count, truncated });
  } catch (e) {
    res.status(200).json({ ok: false, error: String((e && e.message) || e) });
  }
};
