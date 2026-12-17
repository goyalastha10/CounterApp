const input=document.querySelector(".integer")
const Increase = document.querySelector(".increment")
const Decrease = document.querySelector(".decrement")
const Reset = document.querySelector(".reset")


Increase.addEventListener("click",function(){
    input.value = Number(input.value) + 1;
});
Decrease.addEventListener("click", function(){
    input.value = Number(input.value) - 1;
});
Reset.addEventListener("click", function(){
    input.value = ""
});
