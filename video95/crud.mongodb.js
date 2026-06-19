//crud operation
use("crudDB") //ye crudDB ko use karega or usme kam karega

//create
db.createCollection("motiongraphy")//ye crudDB ke ander document collection create karega motiongrphy ke name se

// db.motiongraphy.insertOne({
//     //ye motiongraphy ke ander details ko  add karega or db banaeyga isko jintni baar run karoge utni baar add hoga
//     editor: "rajan",
//     Price: 12000

// })
// db.motiongraphy.insertMany([
//     //isse app bhot saera data 1 bar me insrt kar skate ho 
//     {
//         editor: "rahul",
//         price: 0
//     },
//     {
//         editor: "rishi",
//         price: 0
//     },
//     {
//         editor: "om",
//         price: 0
//     },
//     {
//         editor: "ritesh",
//         price: 550
//     },
//     {
//         editor: "rudra",
//         price: 40
//     },
//     {
//         editor: "gopal",
//         price: 30
//     },
//     {
//         editor: "sawan",
//         price: 120
//     }

// ]
// )

//read
// let a = db.motiongraphy.find({price:0})// findone karenege to sirf 1 nikal ke dega 
//ye hame jinki price 0 hy vo editors ke name nikal ke denga .

//console.log(a)

//console.log(a.count())//ye batayega kitne documents hy 

//console.log(a.toArry())
//ye arry nika kedega

//update

// db.motiongraphy.updateOne({price:0},{$set:{price:100}})//ye sirf 1 ke liye hy 

// db.motiongraphy.updateMany({price:0},{$set:{price:1000}})//ye sabhi me update kar ddega

//delete

db.motiongraphy.deleteOne({price:1000})
//ye sirf 1 ko delete karta hy jiski pruce 1000 hogi

db.motiongraphy.deleteMany({price:100})
//ye sab ko delete karege jinki price 100 hy
//or padhne ke liye mongodb operator se pad sakte ho