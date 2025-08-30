console.log("Hello gautam");
document.title="Exercise of dom "
let box = document.getElementsByClassName("box");
console.log(box)
//through class
   box[0].style.backgroundColor = "green"
   box[1].style.backgroundColor = "yellow"
   box[2].style.backgroundColor="red"
   box[3].style.backgroundColor="blue"
   box[4].style.backgroundColor="pink"

   box[0].style.color ="black"
   box[2].style.color = "yellow"
   box[1].style.color ="green"
   box[3].style.color="white"
    box[4].style.color="red"

for(let i=0;i<5;i++){
        box[i].style.fontSize="20px"
        box[i].style.height="100px"
        box[i].style.weight="100px"
        box[i].style.padding="10px"
        box[i].style.margin="10px"
        box[i].style.borderRadius="10px"
        box[i].style.textAlign="center"
    }

    for(let i=0;i<=4;i++){
        box[i].innerText="this is a gautam developer"
        box[i].style.fontfamily ="cursive"
    }
// through id
    document.getElementById("box1").style.backgroundColor="purple"
    document.getElementById("box2").style.backgroundColor="orange"
    document.getElementById("box3").style.backgroundColor="brown"
    document.getElementById("box4").style.backgroundColor="green"
    document.getElementById("box5").style.backgroundColor="cyan"
    document.getElementById("box1").style.color="white"
    document.getElementById("box2").style.color="black"
    document.getElementById("box3").style.color="red"
    document.getElementById("box4").style.color="purple"
    document.getElementById("box5").style.color="orange"

 //through queryselector
 document.querySelector("#box1").style.backgroundColor="lightgreen" // first element
    document.querySelector("#box1").style.color="orange"
    document.querySelector("#box2").style.backgroundColor="lightblue"
    document.querySelector("#box2").style.color="white"
    document.querySelector("#box3").style.backgroundColor="lightgrey"
    document.querySelector("#box3").style.color="black"
    document.querySelector("#box4").style.backgroundColor="lightyellow" 
    document.querySelector("#box4").style.color="red"
    document.querySelector("#box5").style.backgroundColor="lightpink"
    document.querySelector("#box5").style.color="blue"

  for(let i=1;i<=5;i++){
    document.querySelector("#box"+i).innerText="this is a gautam developer  from nepal "
    document.querySelector("#box"+i).style.fontFamily="cursive"
    document.querySelector("#box"+i).style.fontSize="25px"
   
 }
    document.querySelectorAll(".box").forEach((box)=>{ box.style.height="30vh"    })
    document.querySelectorAll(".box").forEach((e) =>{ e.style.weight="80vh"}) 
    // document.querySelectorAll(".box").forEach((e)=>{
    //     e.style.color="green"
    // })
    



    