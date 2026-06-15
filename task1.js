// Task 1: Traffic Signal Management//

function trafficSignal(color){
    switch(color.toLowerCase()){
        case 'red':
            console.log("Stop! Wait behind the line.");
            break;

            case'yellow':
            console.log("Slow down and prepare to stop.");

            case'green':
            console.log("Go! Proceed with caution.");
            break;
default:
    console.log("Invalid signal color.");

    }
}

//Running function
trafficSignal("green");