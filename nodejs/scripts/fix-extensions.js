const fs = require('fs');
const path = require('path');

/**
 * Script to fix ESM module extensions
 * Adds .js extensions to relative imports in ESM build
 */

function fixExtensions(dir) {
  const files = fs.readdirSync(dir);

  files.forEach((file) => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      fixExtensions(filePath);
    } else if (file.endsWith('.mjs') || file.endsWith('.js')) {
      let content = fs.readFileSync(filePath, 'utf8');
      
      // Replace relative imports without extensions
      content = content.replace(
        /from\s+['"](\.[^'"]+)['"]/g,
        (match, importPath) => {
          if (!importPath.endsWith('.js') && !importPath.endsWith('.mjs')) {
            return `from '${importPath}.js'`;
          }
          return match;
        }
      );

      fs.writeFileSync(filePath, content, 'utf8');
    }
  });
}

const esmDir = path.join(__dirname, '..', 'dist', 'esm');
if (fs.existsSync(esmDir)) {
  console.log('Fixing ESM module extensions...');
  fixExtensions(esmDir);
  console.log('Done!');
}
