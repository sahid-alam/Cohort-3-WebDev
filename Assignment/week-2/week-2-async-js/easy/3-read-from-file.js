const fs = require('fs');
//read a file asynchronously
fs.readFile("3-read-from-file.md", "utf-8", (err, data) => {
    if(err){
        console.log(err)
    } else {
        console.log(data)
    }
})

// Expensive operation
const expensiveOperation = () => {
    let sum = 0;
    for (let i = 0; i < 1000000000; i++) { 
      sum += i;
    }
    console.log('\nExpensive operation done\n');
  };
expensiveOperation();