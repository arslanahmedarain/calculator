

var display = document.getElementById("display");

function append(value){

  display.value += value

}

function clearD(){

  display.value = " ";

}

function del(){

  display.value = display.value.slice(0,-1);

}


function isequal(){

  display.value = eval(display.value);

}