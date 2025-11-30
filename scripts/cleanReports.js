const fs = require('fs');
const path = require('path');

const folders = [
  path.join(__dirname, '..', 'cypress', 'reports'),
  path.join(__dirname, '..', 'cypress', 'reports', '.jsons')
];

folders.forEach(folder => {
  if (fs.existsSync(folder)) {
    fs.rmSync(folder, { recursive: true, force: true });
    console.log(`Deleted: ${folder}`);
  }
});
