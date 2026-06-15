//Task 19: Employee Sorting Dashboard

const staff=[
    {name:"kiran",salary:30000},
      {name:"Ananya",salary:90000},
        {name:"Rohan",salary:50000},
];


//spreading
const lowestToHighest=[...staff].sort((a,b) =>a.salary-b.salary);
const highestToLowest=[...staff].sort((a,b) =>b.salary-a.salary);


console.log("Lowest to Highest:",lowestToHighest);
console.log("Highest to Lowest:",highestToLowest);