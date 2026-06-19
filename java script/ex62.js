//code number = 1

// console.log("business name generator")
//  function f1(name) {
//     console.log ( "food"+ name + "bros")
//     console.log ( "engine"+ name + "limited")
//     console.log ( "goverment"+ name + "hub")
//  }
//  f1('crazy')
//  f1( 'amezing')
//  f1( 'fire')

//code number = 2

// 



let rand = Math.random()
let first,second,third;
// 0 0.33 0.66
// first name 
if(rand<0.33){
    first = "engine"
}
else  if(rand<0.66){
    first = " foods"
}
else{
    first = " garments"
}

//second name
 rand = Math.random()
if(rand<0.33){
    second = "crazy"
}
else  if(rand<0.66){
    second = " amezing"
}
else{
    second = " fire"
}

//third name
 rand = Math.random()
if(rand<0.33){
    third = "bros"
}
else  if(rand<0.66){
    third = "limited"
}
else{
    third = " hub"
}

console.log(`${first}
    ${second} ${third}`)
