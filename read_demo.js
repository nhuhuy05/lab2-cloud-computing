const fs = require('fs');

// 1. Using the readFile() method (Asynchronous)
fs.readFile('./lorem.txt', (err, data) => {
  if (err) {
    return console.log('Error occurred while reading file');
  }
  console.log(data.toString());
});

// 2. Using the readFileSync() method (Synchronous)
const data = fs.readFileSync('./lorem.txt');
console.log(data.toString());
