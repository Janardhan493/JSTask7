//Task 13: Find First Premium Customer

const customers=[
    {name:"Anish",purchaseAmount:12000},
    {name:"Jaan",purchaseAmount:55000},
    {name:"pooja",purchaseAmount:72000},
];
const firstPremiumCustomer=customers.find(c => c.purchaseAmount >50000);
console.log(firstPremiumCustomer);