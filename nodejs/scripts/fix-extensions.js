const fs = require('fs');
const path = require('path');

/**
 * Script to fix ESM module extensions.
 * Adds .js extensions to relative imports/export-froms in the ESM build.
 * Directory barrel imports (e.g. './clients') are rewritten to
 * './clients/index.js', since Node ESM requires fully-specified paths.
 */

function fixFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');

  // Replace relative imports/export-froms without extensions,
  // covering `from '...'`, `export ... from '...'` and dynamic `import('...')`.
  const fixed = content.replace(
    /(from\s+|import\s*\(\s*)(['"])(\.[^'"]*)\2/g,
    (match, prefix, quote, importPath) => {
      if (
        importPath.endsWith('.js') ||
        importPath.endsWith('.mjs') ||
        importPath.endsWith('.json')
      ) {
        return match;
      }

      const resolved = path.resolve(path.dirname(filePath), importPath);
      const suffix =
        fs.existsSync(resolved) && fs.statSync(resolved).isDirectory()
          ? '/index.js'
          : '.js';

      return `${prefix}${quote}${importPath}${suffix}${quote}`;
    },
  );

  if (fixed !== content) {
    fs.writeFileSync(filePath, fixed, 'utf8');
  }
}

function fixExtensions(dir) {
  const files = fs.readdirSync(dir);

  files.forEach((file) => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      fixExtensions(filePath);
    } else if (file.endsWith('.mjs') || file.endsWith('.js')) {
      fixFile(filePath);
    }
  });
}

const esmDir = path.join(__dirname, '..', 'dist', 'esm');
if (fs.existsSync(esmDir)) {
  console.log('Fixing ESM module extensions...');
  fixExtensions(esmDir);

  // Pin module type per output directory (dual CJS/ESM package),
  // so Node does not need to re-parse extension-less .js files.
  const cjsDir = path.join(__dirname, '..', 'dist', 'cjs');
  if (fs.existsSync(cjsDir)) {
    fs.writeFileSync(
      path.join(cjsDir, 'package.json'),
      JSON.stringify({ type: 'commonjs' }, undefined, 2) + '\n',
    );
  }
  fs.writeFileSync(
    path.join(esmDir, 'package.json'),
    JSON.stringify({ type: 'module' }, undefined, 2) + '\n',
  );

  console.log('Done!');
}
