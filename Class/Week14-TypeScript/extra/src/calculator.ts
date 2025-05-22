export default class Calculator {
    add(x: number, y: number): number {
        return x + y;
    }
}

// default export is used when you want to export a single class, function, or object from a module.
// you can only have one default export per module.
// when im importing a default export, i can name it whatever i want.