//Task 15: Gaming Tournament Verification//

const playerAges =[19,22,18,25,30];
const isAllAdults=playerAges.every(age => age >=18);

console.log("Are all players verified adults ?",isAllAdults);