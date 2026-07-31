//ite a function createCounter() that... 
//itialize private variable count=0,
//turn an object with two methods that is
  //increament()- increase count by 1  
  // getCount()- return current count.

function createCounter() {
    let count = 0;

    return {
        increment() {
            count++;
        },
        getCount() {
            return count;
        }
    };
}

const counter = createCounter();
console.log(counter.getCount());
counter.increment();
console.log(counter.getCount());
