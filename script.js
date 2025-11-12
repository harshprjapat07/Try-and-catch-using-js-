//Error Handling 
let a = prompt("Enter First number");
let b = prompt("Enter Second number");
if (isNaN(a) || isNaN(b)) {
    throw SyntaxError("This type of bkchdii is not allowed!!")
}
let sum = parseInt(a) + parseInt(b);//parseInt of using the string type to integer

function main() {

    let x = 1;
    try {
        console.log("The sum is ", sum * x);
        return true;
    }

    catch (error) {
        // console.log("Error name: ",error.name);
        // console.log("Error message: ",error.message);
        // console.log("Error stack: ",error.stack);
        console.log("")
        return false;
    }
    finally {
        console.log("Files are being closed and db connection is being closed")
    }

    // console.log("Sum = ",sum);
}

let c = main();
console.log(c)