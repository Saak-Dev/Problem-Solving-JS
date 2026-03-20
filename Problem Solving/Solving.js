function FizzBuzz(n) {
    if (n <= 0 || n >= 100 || !Number.isInteger(n)) {
        console.log("Error");
        return;
    }

  
    for (let i = 1; i <= n; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            console.log("FizzBuzz");
        } else if (i % 3 === 0) {
            console.log("Fizz");
        } else if (i % 5 === 0) {
            console.log("Buzz");
        } else {
            console.log(i);
        }
    }
}

FizzBuzz(0);   
FizzBuzz(100); 
FizzBuzz(16);  



