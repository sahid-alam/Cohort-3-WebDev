const fs = require('fs');

const content = 'This is an example of writing to a file asynchronously.';

fs.writeFile('example.txt', content, 'utf8', (err) => {
    if (err) {
        console.error('Error writing to file:', err);
        return;
    }
    console.log('File written successfully!');
});
