const fs = require('fs');

// 1. Using the writeFile() method
fs.writeFile('file.txt', 'Hello World!', (err) => {
  if (err) throw err;
  console.log('Saved!');

  // 2. Using the appendFile() method
  fs.appendFile('file.txt', ' Hello World', (err) => {
    if (err) throw err;
    console.log('Updated!');
  });
});
