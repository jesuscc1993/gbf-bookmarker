const { cpSync, mkdirSync, readdirSync, rmSync } = require('fs');

const copyFile = (source, destination) => {
  try {
    cpSync(source, destination);
  } catch (error) {
    console.error('Failed to copy file', { source, destination }, error);
  }
};

const copyFolder = (source, destination) => {
  try {
    cpSync(source, destination, { recursive: true });
  } catch (error) {
    console.error('Failed to copy folder', { source, destination }, error);
  }
};

const createPath = (path) => {
  try {
    mkdirSync(path, { recursive: true });
  } catch (error) {
    console.error('Failed to create path', path, error);
  }
};

const remove = (path) => {
  try {
    rmSync(path, { recursive: true, force: true });
  } catch (error) {
    console.error('Failed to remove path', path, error);
  }
};

const readDirectory = (path) => {
  try {
    return readdirSync(path, { withFileTypes: true });
  } catch (error) {
    console.error('Failed to read directory', path, error);
    return [];
  }
};

exports.copyFile = copyFile;
exports.copyFolder = copyFolder;
exports.createPath = createPath;
exports.remove = remove;
exports.readDirectory = readDirectory;
