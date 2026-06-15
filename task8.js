//Task 8: Promotional Offers//

function * promptinalOfferGenerator(){
    yield  "10% OFF";
    yield "20% OFF";
    yield "Free Delivery";
    yield "Buy 1 Get 1";
}

//Instantiating the genrator
const offerEnigne = promptinalOfferGenerator();

//calling next()
console.log(offerEnigne.next().value);
console.log(offerEnigne.next().value);