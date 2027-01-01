function zeroValidation(number){
      
      if (number > 0){
        a =  "The number " + number + " is greater than zero"
      }
      else if(number < 0){
        a = "The number " + number + " is lesser than zero"

      }
      else{
        a = "The number is zero"
        
      }
      return a 


}
//console.log (zeroValidation(1))  //if the declaration 
//console.log (zeroValidation(-5))
//console.log (zeroValidation(0))

let number = 2               
console.log(zeroValidation(number))