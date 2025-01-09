const fs =  require("fs");
const { program } = require("commander");

program
  .name('counter')
  .description('CLI to do file based tasks')
  .version('0.8.0');

program.command('count_words')
    .description('count the number of words in a file')
    .argument('<file>','file to count the number of words')
    .action((file) => {
        fs.readFile(file, "utf-8", function(err, data) {
            if (err) {
                console.log(err)
            }
            else {
                // const words = data.split(' ').length;
                // Efficient word counting
                const words = data.split(/\s+/).filter(Boolean).length;

                console.log(`There are ${words} words in ${file}`);
            }
        })
    })

program.parse();