const fs = require("fs");
const pub = __dirname + "/public";
if (!fs.existsSync(pub)) { console.error("public/ missing"); process.exit(1); }
console.log("Build OK:", fs.readdirSync(pub).join(", "));
