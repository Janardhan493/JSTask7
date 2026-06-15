//Task 7: E-commerce Discount Engine//
function applyDiscount(cartAmonut, callback){
    console.log("Processing discount calculation..");
    const discounteAmount=cartAmonut-(cartAmonut*0.15);
    callback(discounteAmount);
}

function generateInvoice(amount){
    console.log(`Invoice Genrated Sucessfully!Total Payable:${amount}`);
}

//running the flow
applyDiscount(2000, generateInvoice);