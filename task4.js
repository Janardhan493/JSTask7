//Task 4: College Admission Eligibility//
function checkAdmissionEligibility(age,percentage,hasPassesEntrance){
    if(age >=18){
        if(percentage >= 70){
        if(hasPassesEntrance){
        console.log("Admission Accepted!");
}else{
    console.log("Admission Rejected: Entrance Exam Not Passed.");
}
}
else{
    console.log("Admission Rejected:Percentage is below 70%");
}
}else{
    console.log("Admission Rejected: Candidate is Under 18");
}
}
//test cases
checkAdmissionEligibility(20,65,true);
checkAdmissionEligibility(21,85,true);