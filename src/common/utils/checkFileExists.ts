import fs from 'fs/promises';

export default function checkFileExists(path) {
  return fs
    .access(path, fs.constants.F_OK)
    .then(() => true)
    .catch(() => false);
}
