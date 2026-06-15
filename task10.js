//Task 10: Online Exam System//

function calculateTotalMarks(studentName,...marks){
    const total=marks.reduce((sum, mark) => sum+mark,0);
    return `${studentName} scored a total of ${total} marks.`;
}

//running
const results =calculateTotalMarks("Jaan",85,90,78,92);
console.log(results);