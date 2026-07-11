const fs = require('fs');
let file = 'src/components/sections/ServiceSupportContent.tsx';
let content = fs.readFileSync(file, 'utf-8');
content = content.replace(/ data-w-id="[^"]+"/g, '');
fs.writeFileSync(file, content);
console.log('Removed data-w-id from ServiceSupportContent.tsx');
