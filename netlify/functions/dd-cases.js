// Public: published cases, with locked drops, answers and solutions removed.
// Admins can add ?preview=1 to see drafts and every drop.
const { listCases, getAdmin, publicCase, json } = require("../lib/dd");

exports.handler = async (event) => {
  try {
    const q = event.queryStringParameters || {};
    const preview = q.preview === "1" && !!getAdmin(event);
    const all = await listCases();
    const cases = all
      .filter((c) => preview || c.status === "published")
      .map((c) => publicCase(c, { preview }))
      .sort((a, b) => Date.parse((b.drops[0] || {}).release || 0) - Date.parse((a.drops[0] || {}).release || 0));
    return json(200, { cases, preview });
  } catch (e) {
    return json(500, { error: "Couldn't load cases." });
  }
};
