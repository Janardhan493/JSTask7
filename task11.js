//Task 11: Employee Profile

const employeeObj={
    name:"Jaan",
    department:"Engineering",
    salary:75000,
    experince:"5years"
}

//destructuring

const{name,department,salary,experince}=employeeObj;

console.log("Name:",name);
console.log("Dept:",department);
console.log("Salary:",salary);
console.log("Exp:",experince);