const path = require('path');
const {
  copyFile,
  copyFolder,
  createPath,
  readDirectory,
  remove,
} = require('./file-utils');

const rootPath = path.resolve(__dirname, '..');
const buildPath = path.join(rootPath, 'build');
const buildFolders = ['assets', 'src', 'vendor'];
const buildFiles = ['manifest.json'];
const cleanExtensions = ['.scss', '.css.map', '.md'];

const createBuildFolders = () => {
  remove(buildPath);
  createPath(buildPath);
};

const copyBuildFolders = () => {
  buildFolders.forEach((folder) => {
    copyFolder(path.join(rootPath, folder), path.join(buildPath, folder));
  });

  buildFiles.forEach((file) => {
    copyFile(path.join(rootPath, file), path.join(buildPath, file));
  });
};

const cleanBuildFolders = (folderPath = buildPath) => {
  readDirectory(folderPath).forEach((entry) => {
    const entryPath = path.join(folderPath, entry.name);

    if (entry.isDirectory()) {
      cleanBuildFolders(entryPath);
    } else if (
      cleanExtensions.some((extension) => entry.name.endsWith(extension))
    ) {
      remove(entryPath);
    }
  });
};

const build = () => {
  createBuildFolders();
  copyBuildFolders();
  cleanBuildFolders();
};

if (require.main === module) {
  try {
    build();
  } catch (error) {
    console.error(error);
    process.exitCode = 1;
  }
}

exports.build = build;
exports.createBuildFolders = createBuildFolders;
exports.cleanBuildFolders = cleanBuildFolders;
exports.copyBuildFolders = copyBuildFolders;
