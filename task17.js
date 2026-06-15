//Task 17: Mobile Number Validator

function validateMobileNumber(numberStr){
    const isValidLength=numberStr.length ==10;
    const startCorrectly=['6','7','8','9'].some(digit => numberStr.startsWith(digit));

    return isValidLength && startCorrectly;
}

console.log("Testing 9989765890:",validateMobileNumber("9989765890"));
console.log("Testing 9989765800:",validateMobileNumber("9989765800"));
