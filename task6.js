//Task 6: Salary Processing System
function calculateSalary(base,allowances){
    return base + allowances;
}
function calculateBonus(totalSalary){
    const bonusPercentage=0.10;
    return totalSalary*bonusPercentage;
}

const employeeSalary = calculateSalary(50000,15000);
const finalBonus =calculateBonus(employeeSalary);

console.log(`Calculated Salary: ${employeeSalary}`);
console.log(`Calculated Bonus: ${finalBonus}`);