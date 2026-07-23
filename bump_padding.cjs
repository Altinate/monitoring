const fs = require('fs');
const path = require('path');

const walkSync = (dir, filelist = []) => {
  fs.readdirSync(dir).forEach(file => {
    const dirFile = path.join(dir, file);
    if (fs.statSync(dirFile).isDirectory()) {
      filelist = walkSync(dirFile, filelist);
    } else {
      filelist.push(dirFile);
    }
  });
  return filelist;
};

const files = walkSync('./src').filter(f => f.endsWith('.tsx'));

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  
  // Bump padding classes
  content = content.replace(/px-4 py-2/g, 'px-6 py-3');
  content = content.replace(/px-4 py-1/g, 'px-5 py-2');
  content = content.replace(/px-4 py-2\.5/g, 'px-6 py-3.5');
  content = content.replace(/px-6 py-4/g, 'px-8 py-5');
  content = content.replace(/px-6 py-5/g, 'px-8 py-6'); // For PromQL input
  content = content.replace(/px-5 py-3/g, 'px-8 py-4'); // For Header service links
  
  // Replace the specific w-full PromQL input padding if it's currently px-4 py-4
  content = content.replace(/px-4 py-4/g, 'px-6 py-6');
  
  // Bump some p-4 to p-6 (mostly card paddings and badges)
  content = content.replace(/p-4/g, 'p-6');
  
  fs.writeFileSync(file, content);
});

console.log('Padding bumped in all components.');
