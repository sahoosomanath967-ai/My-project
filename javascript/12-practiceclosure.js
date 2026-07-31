// write a function createMassage(msg) that return another function , 
// when the returned function is called, it should print the massage.

function createMassage(msg) {
    return function () {
        console.log(msg);
    };
}

const greet = createMassage("Hello, World!");
greet();
