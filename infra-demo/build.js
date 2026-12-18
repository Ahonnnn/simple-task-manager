const fs = require("node:fs");
const label = process.env.TEAM_LABEL || "Belum terhubung";
fs.writeFileSync("index.html", `<!doctype html><meta charset="utf-8"><title>Infra demo</title><h1>Simple Task Manager - Infrastruktur</h1><p id="team"></p><script>document.querySelector("#team").textContent =${JSON.stringify(label).replace(/</g, "\\u003c")};</script>`);
