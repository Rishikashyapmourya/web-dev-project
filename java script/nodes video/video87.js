const fs = require("fs")

//console.log(fs)
console.log("starting")
// fs.WriteFileSync("rishi.txt","rishi is good developer") 
fs.WriteFile("rishi2.txt", "hii name is rishi ", () => {
    console.log("done")//dono se file ko write kar sakte hy but write file ko jyada preffer karte hy 
    // sync problem create kar deti hy
    fs.readFile("rishi2.txt", (error, data) => {
        console.log(error, data.tostring())//file ko read kaarne ke liye 
    })
})
//jab read hoga fir write ho read hoga write hoga ye hi chalta rhega use callback hell kahate hy 

fs.appendFile("rishi.txt", "rishi is an engineer", (error, data) => {
    console.log("data")
})// is se jis bhi file me append karrna chahte ho usme append ho jayega jitni baar run karoge utni append hoga 
console.log("ending")