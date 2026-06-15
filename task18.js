//Task 18: URL Slug Generator

const title ="Learn Java Script Complete Course";
const slug =title.toLowerCase().split(" ").join("-");

console.log(slug);