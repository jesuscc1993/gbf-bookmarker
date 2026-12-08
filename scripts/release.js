const { existsSync } = require('fs');
const path = require('path');
const { executeFile } = require('./cmd-utils');
const { copyFile, copyFolder, readDirectory, remove } = require('./file-utils');

const rootPath = path.resolve(__dirname, '..');
const buildPath = path.join(rootPath, 'build');
const releaseFiles = [
  'assets',
  'manifest.json',
  'package.json',
  'src',
  'vendor',
];

const run = () => {
  if (!existsSync(buildPath)) {
    throw new Error(
      'Build output not found. Run the build command before releasing.',
    );
  }

  executeFile('git', ['checkout', 'release'], { cwd: rootPath });

  releaseFiles.forEach((file) => remove(path.join(rootPath, file)));

  readDirectory(buildPath).forEach((entry) => {
    const sourcePath = path.join(buildPath, entry.name);
    const destinationPath = path.join(rootPath, entry.name);

    if (entry.isDirectory()) {
      copyFolder(sourcePath, destinationPath);
    } else {
      copyFile(sourcePath, destinationPath);
    }
  });

  remove(buildPath);
};

if (require.main === module) {
  try {
    run();
  } catch (error) {
    console.error(error);
    process.exitCode = 1;
  }
}

exports.run = run;
