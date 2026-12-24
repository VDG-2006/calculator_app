//variables
let number1=null;
let operator=null;
let number2=null;
let reset=null;

//temporary array
let tempArray=[];

//DOM meathods
let inputDisplay=document.querySelector(".input-display");
let outputDisplay=document.querySelector(".output-display");
let numbers=document.querySelectorAll(".number");
let operations=document.querySelectorAll(".operation");

//event listeners
numbers.forEach((number)=>{
    number.addEventListener('click',()=>{
        let num=number.textContent;
        pushDigit(num);
        showArray();
    });
});

operations.forEach((operation)=>{
    operation.addEventListener('click',()=>{
        if(operation.textContent=== "DEL"){
            return delBtn();
        }
        if(operation.textContent=== "AC"){
            return allClearBtn();
        }
        if(tempArray.length === 0){
            return;
        }
        if(operation.textContent==="="){
            if(number1===null) return;
            number2=getNum();
            outputDisplay.value=operate(number1,operator,number2);
            return;
        }
        number1=getNum();
        operator=operation.textContent;
        showArray();
    });
});