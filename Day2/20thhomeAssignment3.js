function launchBrowser(browserName){
    
    if (browserName === "Chrome"){
        console.log("This is chrome browser");
        
    }
    else if (browserName != "Chrome") {
        console.log("This is not chrome browser");
        
        
    }

}



/*function launchBrowser (browserName){   //with return
     if(browserName==="chrome")
        b = "This is chrome"
        else if (browserName !=="chrome")
        b = "This is not chrome"
        return b
}
browser = "chrome"
console.log(launchBrowser(browser));*/

function runTests(testType){
      switch (testType) {
        case "smoke":
            console.log("This is smoke test" )
        break;

        case "sanity":
            console.log("This is sanity test" )
        break;
        case "sanity":
            console.log("This is sanity test" )    
        break;
        case "regression":
             console.log("This is regression test" )   
        break;
        default :
            console.log("default is smoke test" )
            break;
      }
}
let browserName = "Edge"
let testType = "smoke"
launchBrowser(browserName)
runTests(testType);

/*function runTests(testType){
    switch(testType){
    case "smoke":
        a = "This is smoke test"
        break
    case "sanity":
        a = "This is sanity test"
        break
    case "regression":
        a = "This is regression test"
        break 
    default:
            a = "Default is smoke test"
    break
    }
    return a
}
let test = "smoke"
console.log(runTests(test));*/
