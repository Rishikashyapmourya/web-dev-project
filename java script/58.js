console.log("this is video 58 for js function")
function nice(name){
    console.log("hiii"+ name + "your nice")
    console.log("hiii"+ name + "your good")
    console.log("hiii"+ name + " sita is friend")
    console.log("hiii"+ name + "your tshirt is nice")
}
//same santance with multiple name.
// nice('ram')
// nice('laxaman')

function sum(a,b,c=3) {
    //c has defoult value.
   // console.log(a+b)
    return a+b+c
    
}
result1= sum(3 , 6)
result2= sum(3 , 5)
result3= sum(3 , 7)
console.log("your sum is :",result1)
console.log("your sum is :",result2)
console.log("your sum is :",result3)

//arrow function
const func1 =(x)=>{
    console.log("i am arrow function",x)

}
func1(34)
func1(343)
func1(24)

