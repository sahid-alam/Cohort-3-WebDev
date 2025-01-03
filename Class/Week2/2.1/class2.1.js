// function sum(n) {
// 	let ans = 0;
// 	for (let i = 1; i <= n; i++) {
// 		ans = ans + i
// 	}
// 	return ans;
// }
// const ans1 = sum(100);
// console.log(ans1);
// const ans2 = sum(1000);
// console.log(ans2);
// const ans3 = sum(10000);
// console.log(ans3);


// i/o  Heavy Operations

const fs = require("fs");

// // syncronous
// const contents = fs.readFileSync("a.txt", "utf-8"); //utf-8 --> file format like bytes, hex etc
// console.log(contents);

// const contents2 = fs.readFileSync("b.txt", "utf-8"); //utf-8 --> file format like bytes, hex etc
// console.log(contents2);

// asyncronous
function print(err, data) {
    console.log(data);
}
fs.readFile("a.txt", "utf-8", print);

console.log("done!"); // 1st it get prints 