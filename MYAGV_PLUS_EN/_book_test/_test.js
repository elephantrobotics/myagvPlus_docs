const fs = require('fs');
const path = require('path');
const p = path.join(process.cwd(), '_book_test', 'node-test.md');
fs.writeFileSync(p, '# node test', 'utf8');
console.log('Node Write OK:', p);
