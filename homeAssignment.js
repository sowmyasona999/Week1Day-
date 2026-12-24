function isOddorEven (number) {
    //let number=10;
    if(number%2===0) {
        console.log("even");
        
    }else {
        console.log("odd");
        
    }
}

let num = 10;

isOddorEven(num);
isOddorEven(20);
isOddorEven(15);



function checkNumber(number) {
    //let number = 10;

    if (number > 0) {
        console.log("Positive");

    } else if (number < 0) {
        console.log("Negative");

    } else {
        console.log("Zero");
    }
}

checkNumber(10);
checkNumber(-20);
checkNumber(0);


function launchbrowser(browsername) {
    if(browsername === "chrome") {
        console.log("Launch chrome browser");
        
    }
    else {
         console.log("Launch other browser");
    }
}

launchbrowser("chrome")
launchbrowser("firefox")

function runtests(testype) {
switch(testype) {
    case "smoke":
        console.log("run smoke test");
        break;
    case "sanity":
        console.log("run sanity test");
        break;
    case "regression":
        console.log("run regression test");
        break;
    default:
        console.log("Invalid Test");

        }
}
runtests("smoke")
runtests("regression")
runtests("endtoend")
