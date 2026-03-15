const btnEL=document.querySelector(".btn");
const inputEl=document.getElementById("input")
const copyEL=document.querySelector(".fa-copy")
const alertContainerEl=document.querySelector(".alert-container")

btnEL.addEventListener("click",()=>{
    createPassword();
})

copyEL.addEventListener("click",()=>{
copyPassword();
if(inputEl.value){
alertContainerEl.classList.remove("active")
setTimeout(() => {
    alertContainerEl.classList.add("active")
}, 2000);
}
})

function createPassword(){

    const chars= "0123456789abcdefghijklmnopqrstvuwxyz@!#$%^&*()";
    const passwordLength=14;
    let password ="";
    for (let index = 0; index < passwordLength; index++) {
        const randomNum=Math.floor (Math.random()*chars.length)
        password += chars.substring(randomNum,randomNum+1);
        
       
    }

     inputEl.value=password;
     alertContainerEl.innerText=password+ " copied";
    
}
function copyPassword(){
    inputEl.select();
    navigator.clipboard.writeText(inputEl.value);

    
}