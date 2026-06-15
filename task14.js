//Task 14: Company Expense Tracker//
const  expenses=[2500,15000,4300,8200];
const totalExpenses=expenses.reduce((accumulator,current) => accumulator+current,0);
console.log(`Grand Total Expense:${totalExpenses}`);