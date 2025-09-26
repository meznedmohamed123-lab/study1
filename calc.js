const display = document.getElementById("input");

function appendToDisplay(value){
    display.value += value;
}

function clearDisplay(){
    display.value = "";
}

function calculate(){
    display.value = eval(display.value);
}