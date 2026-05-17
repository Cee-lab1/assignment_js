const firstnameinput = document.getElementById("firstnameinput");
const departmentinput = document.getElementById("departmentinput") ;
const welcomebtn = document.getElementById("welcomebtn") ;
const welcomemessage = document.getElementById("welcomemessage");  

welcomemessage.addEventListener("click", function () {
    welcomemessage.textContent = 
    "Welcome" + " " + (firstnameinput.value + departmentinput.value)
});
 

const addbtn = document.getElementById("addbtn") ;
const subbtn = document.getElementById("subbtn");
const mulbtn = document.getElementById("mulbtn") ;
const divbtn = document.getElementById("divbtn") ;

const showresult = document.getElementById("result") 

//add 
addbtn.addEventListener("click", function () {
    const number1 = Number(document.getElementById("num1").value); 
    const number2 = Number(document.getElementById("num2").value); 

    showresult.textContent = "result is " + (number1 + number2);
});  

//multiply 
mulbtn.addEventListener("click", function () {
    const number1 = Number(document.getElementById("num1").value); 
    const number2 = Number(document.getElementById("num2").value); 

    showresult.textContent = "result is " + (number1 * number2);
}); 

//sub 
subbtn.addEventListener("click", function () {
    const number1 = Number(document.getElementById("num1").value); 
    const number2 = Number(document.getElementById("num2").value); 

    showresult.textContent = "result is " + (number1 / number2);
}); 

//divide 
divbtn.addEventListener("click", function () {
    const number1 = Number(document.getElementById("num1").value); 
    const number2 = Number(document.getElementById("num2").value); 

    showresult.textContent = "result is " + (number1 + number2);
}); 

//password
const password = document.getElementById("password") 
const showbtn = document.getElementById("showbtn") 
const message = document.getElementById("message") 

//toggle 
showbtn.addEventListener("click", function () {
    if (password.type === "password")  {password.type = "text"; 
        showbtn.textContent = "hide";
    } else {password.type = "password";
        showbtn.textContent = "show";}
}) 

//strength 
password.addEventListener("keyup", function () {
    const passwordvalue = password.value; 

    if (passwordvalue.length < 6) {
        message.textContent = "weak password";
    } 
    else if (passwordvalue.length < 6 && passwordvalue.length <=10) {
        message.textContent = "medium password";
    } 
    else {
        message.textContent = "strong password";
    } 

})