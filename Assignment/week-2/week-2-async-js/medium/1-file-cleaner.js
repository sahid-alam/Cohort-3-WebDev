const fs = require('fs');


function fileCleaner(filePath){
    fs.readFile(filePath, 'utf-8', (err, data)=> {
        if(err){
            console.error('Error reading the file:', err);
                return;
        }
        // have to see solution, i was gonna use split function
        const cleaneddata = data.replace(/\s+/g,' ').trim();
    
        fs.writeFile(filePath, cleaneddata, 'utf-8', (err)=>{
            if(err){
                console.error('Error writing to the file:', err);
                    return;
            }
            console.log("filed cleaned!")
        })
    })
}

fileCleaner("a.txt");



