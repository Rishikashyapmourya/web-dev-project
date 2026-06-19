import fs from "fs/promises"
let a = await fs.readFile("rishi.txt")//is se file read hogi 
let b = await fs.appendFile("rishi.txt","this is a promise")//isse file append ya write hogijitni baar run karoge
console.log(a.toString(),b)

// import path from"path"
// console.log(path) //path module ke baare me batayega 