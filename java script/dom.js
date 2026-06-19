console.log("rishi")


//  let boxes = document.getElementsByClassName("box")
//  console.log(boxes)
//  boxes[0].style.backgroundColor="red"
//  boxes[1].style.backgroundColor="green"
//  boxes[2].style.backgroundColor="pink"
//  boxes[3].style.backgroundColor="powderblue"
//  boxes[4].style.backgroundColor="yellow"
//  boxes[5].style.backgroundColor="purple"
 

//document.getElementById("red").style.backgroundColor = "red" // jiski id red sirf vahi ekement green hoga 

// document.querySelector(".box").style.backgroundColor = "red"; // box name ki class pehle jisse match hogi vo pehla element red hoga

document.querySelectorAll(".box") .forEach(e => {
    e.style.backgroundColor = "green";
})//sabhi box ka color green ho jayega


    