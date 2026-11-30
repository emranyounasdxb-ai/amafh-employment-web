// Install this as ~/amafh-portal/app.js, outside the release tree.
const fs = require("node:fs");
const path = require("node:path");
const release = fs.realpathSync(path.join(__dirname, "../amafh-deploy/current"));
process.chdir(release);
process.loadEnvFile(path.join(__dirname, "../amafh-deploy/production.env"));
process.env.NODE_ENV = "production";
process.env.AMAFH_RELEASE = path.basename(release).split("-")[0];
require(path.join(release, "app.cjs"));
