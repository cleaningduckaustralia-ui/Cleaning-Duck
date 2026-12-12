const fs = require('fs');
const path = require('path');

const publicImagesDir = path.join(__dirname, 'client', 'public', 'images');
const outputFile = path.join(__dirname, 'client', 'src', 'data', 'galleryImages.json');

const ALLOWED_CATEGORIES = [
  'BondEnd of lease',
  'Post construction',
  'Presale',
  'Carpet cleaning',
  'Upholstery',
];

function getAllFiles(dirPath, arrayOfFiles) {
  const files = fs.readdirSync(dirPath);

  arrayOfFiles = arrayOfFiles || [];

  files.forEach(function (file) {
    const fullChild = path.join(dirPath, file);
    if (fs.statSync(fullChild).isDirectory()) {
      arrayOfFiles = getAllFiles(fullChild, arrayOfFiles);
    } else {
      if (file.toLowerCase().endsWith('.jpg') || file.toLowerCase().endsWith('.jpeg') || file.toLowerCase().endsWith('.png')) {
        // convert to relative web path
        const relativePath = fullChild.replace(path.join(__dirname, 'client', 'public'), '').replace(/\\/g, '/');
        // determine category from parent folder name
        const category = path.basename(dirPath);
        if (ALLOWED_CATEGORIES.includes(category)) {
          arrayOfFiles.push({ src: relativePath, category: category });
        }
      }
    }
  });

  return arrayOfFiles;
}

try {
  // create data dir if not exists
  const dataDir = path.dirname(outputFile);
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  const result = getAllFiles(publicImagesDir).sort((a, b) => {
    const catDiff = ALLOWED_CATEGORIES.indexOf(a.category) - ALLOWED_CATEGORIES.indexOf(b.category);
    if (catDiff !== 0) return catDiff;
    const aIsNew = path.basename(a.src).startsWith('cda-') ? 0 : 1;
    const bIsNew = path.basename(b.src).startsWith('cda-') ? 0 : 1;
    if (aIsNew !== bIsNew) return aIsNew - bIsNew;
    return a.src.localeCompare(b.src);
  });
  fs.writeFileSync(outputFile, JSON.stringify(result, null, 2));
  console.log('Successfully generated galleryImages.json with ' + result.length + ' images.');
} catch (error) {
  console.error('Error generating gallery:', error);
}
