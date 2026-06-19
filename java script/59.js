//console.log("Faulty calculator");

let random = Math.random()
let a = prompt("Enter your first number")
let c = prompt("Enter operation")
let b = prompt("Enter your second number")

let obj = { 
 "+":"-",
 "*":"+",
 "-":"/",
 "/":"**",
}


if (random > 0.1){
    console.log(`the result is ${a} ${c} ${b}`)
    alert(`the result is ${eval(`${a} ${c} ${b}`)}`)
} 
else {
     c = obj[c]
    alert(`the result is ${eval(`${a} ${c} ${b}`)}`)

}
