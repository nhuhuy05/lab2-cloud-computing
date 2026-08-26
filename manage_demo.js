const fs = require('fs');

const path = './file.txt';

// 1. Check if file exists using fs.access()
fs.access(path, fs.F_OK, (err) => {
  if (err) {
    console.error(err);
    return;
  }

  // 2. Copy file using fs.copyFile()
  fs.copyFile('file.txt', 'copyfile.txt', (err) => {
    if (err) throw err;
    console.log('File is copied!');

    // 3. Rename file using fs.rename()
    fs.rename('copyfile.txt', 'oldfile.txt', (err) => {
      if (err) throw err;
      console.log('File Renamed!');

      // 4. Delete file using fs.unlink()
      fs.unlink('oldfile.txt', (err) => {
        if (err) throw err;
        console.log('File deleted!');
      });
    });
  });
});
