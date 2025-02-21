//falied to  build all the logic but can do some of it
// new learning .padStart(targetLength, padString) (padString: what you want to add)
const updateClock = () => {
    const now = new Date();

    // 24-hour format
    const hours24 = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const seconds = now.getSeconds().toString().padStart(2, '0');
    
    // 12-hour format
    // const hours12 = now.getHours() % 12 === 0 ? 12 : now.getHours() % 12;
    //or
    // const hours12 = now.getHours() % 12 || 12;
    //or
    // const hours24 = now.getHours();
    // const hours12 = hours24 === 0 ? 12 : (hours24 > 12 ? hours24 - 12 : hours24);
    // or
    const hours12 = ((now.getHours() + 11) % 12 + 1).toString().padStart(2, '0');
    const ampm = now.getHours() >= 12 ? 'PM' : 'AM';
    
    console.log(`24-hour format: ${hours24}:${minutes}:${seconds}`);
    console.log(`12-hour format: ${hours12}:${minutes}:${seconds} ${ampm}`);

    setTimeout(updateClock, 1000);
};

updateClock();