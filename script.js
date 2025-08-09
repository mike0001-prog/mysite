let input =document.getElementById("text-input")
let result =document.getElementById("result")

const checkPalindrome = val => {
  if(val==""){
  alert("please input a value")
  return;
  
}
const filter = val.replace(/[^A-Za-z0-9]/gi,'').toLowerCase()  
const Revarr = filter.split('').reverse()
const Revstring = Revarr.join('')
console.log(Revstring)
result.innerHTML = filter===Revstring?`${val} is  a palindrome`:`${val} is not a palindrome`
}
let btn = document.getElementById("check-btn");
btn.addEventListener("click",
  function(){
checkPalindrome(input.value)
result.style.display = "block"
}
)
/*const checkPalindrome = val => {
const filter = val.replace(/[^A-Za-z0-9]/gi,'').toLowerCase()  
const Revarr = filter.split("").reverse()
const Revstring = Revarr.join("")
console.log(Revstring)
filter===Revstring?console.log("palindrome"):console.log("not palindrome ")
}
checkPalindrome("a")*/