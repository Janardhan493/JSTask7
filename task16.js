//Task 16: Job Portal Search
const candidates =[
    {name:"Vijay",skills:["Java","SQL"]},
     {name:"Vijay",skills:["HTML","CSS","JS"]},
      {name:"Vijay",skills:["Python"]},

];
const hasReactCandidate=candidates.some(c => c.skills.includes("React"));

console.log("Found at least one React Developer?", hasReactCandidate);