const { execFileSync, execSync } = require('child_process');

const execute = (command) => {
  try {
    execSync(command);
  } catch (error) {
    console.error('Failed to execute', command, error);
  }
};

const executeFile = (file, args = [], options = {}) => {
  try {
    execFileSync(file, args, options);
  } catch (error) {
    console.error(`Failed to executeFile`, file, args, error);
  }
};

exports.execute = execute;
exports.executeFile = executeFile;
