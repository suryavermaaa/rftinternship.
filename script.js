const counter =document.getElementById('counter')
const incrementbtn =document.getElementById('incrementbtn')
const decrementbtn =document.getElementById('decrementbtn')
const restbtn =document.getElementById('restbtn')
 let count=0
 //update count
 function updatecounter(){
    counter.textContent =count
 }
 incrementbtn.addEventListener('click',() => {
    count = count +5;
     updatecounter()
 }
)
decrementbtn.addEventListener('click',() => {
    count = count-5;
  updatecounter()
})
restbtn.addEventListener('click',() =>{
    count = 0;
      updatecounter()
}
)