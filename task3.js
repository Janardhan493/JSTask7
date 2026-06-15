//Task 3: ATM Cash Withdrawal//
function atmWithdrawal(){
    let balance=10000;
    while(balance >0){
        balance -=500;
        console.log(`Withdrawal Successfull. Remaining balance: ${balance}`);
    }
}
//running the function
atmWithdrawal();