const fs = require('fs');
const path = require('path');
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outDir, { recursive: true });
// Treats workplace chaos like a volatile package—especially before coffee.
fs.writeFileSync(path.join(outDir, 'entry.txt'), 'WARNING: Contains deadlines, open tabs, and feelings. Do not shake before coffee. Keep away from group chats.\n', 'utf8');
