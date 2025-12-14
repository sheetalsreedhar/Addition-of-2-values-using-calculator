function operation() {
var ans =document.getElementById("txtbox3");
var x = document.forms["myForm"]["txtbox1"].value;
var y = document.forms["myForm"]["txtbox2"].value;
if (x == "") {
  alert("Value A must be filled out");
  return false;
} else if(y == ""){
    alert("Value B must be filled out");
    return false;
}
if (document.getElementById("add").checked) {
    ans.value= calculate('add');
}
if (document.getElementById("subtract").checked) {
    ans.value= calculate('subtract');
}
if (document.getElementById("multiply").checked) {
    ans.value= calculate('multiply');
}
if (document.getElementById("divide").checked) {
    ans.value= calculate('divide');
}
}

function calculate(action){
        var num1 = document.getElementById("txtbox1").value;
        var num2 = document.getElementById("txtbox2").value;
        var result;
        switch(action){
            case 'add':
                result= parseInt(num1)+parseInt(num2);
                break;
            case 'subtract':
                result= num1-num2;
                 break;
            case 'multiply':
                result= num1*num2;
                 break;
            case 'divide':
                result= num1/num2;
                 break;
        }
        return result;
    }
