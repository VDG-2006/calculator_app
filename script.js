//variables
let number1=null;
let operator=null;
let number2=null;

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
        handleOperation(operation.textContent);        
    });
});

function showArray(){
    let text="";
    if(number1!=null){
        text=number1+ " "+operator+" ";
    }
    inputDisplay.value=text+tempArray.join("");
}

function delBtn(){
    tempArray.pop();
    showArray();
}

function pushDigit(digit){
    if(digit==="." && tempArray.includes(".")) return;
    if(digit==="." && tempArray.length===0) tempArray.push("0");
    if(tempArray.length==1 && tempArray[0]=="0" && digit!==".") tempArray.pop();
    tempArray.push(digit);
}

function getNum(){
    const num=tempArray.join("");
    tempArray=[];
    return num;
}

function allClearBtn(){
    tempArray=[];
    number1=null;
    operator=null;
    number2=null;
    inputDisplay.value="";
    outputDisplay.value="";
    showArray();
}

function add(a,b) { return a+b; }
function subtract(a,b) { return a-b; }
function multiply(a,b) { return a*b; }
function divide(a,b) { return a/b; }

function operate(a,operator,b){
    let result;
    a=Number(a);
    b=Number(b);
    switch(operator){
        case "+":
            result=add(a,b);
            break;
        case "-":
            result=subtract(a,b);
            break;
        case "*":
            result=multiply(a,b);
            break;
        case "/":
            if(b===0){
                result="Cannot divide by 0";
                break;
            }
            result=divide(a,b);
            break;
        default:
            result="Invalid Logic";
    }
    return result;
}

function handleOperation(op){
    if(op=== "DEL"){
        return delBtn();
    }
    if(op=== "AC"){
        return allClearBtn();
    }
    if(tempArray.length === 0){
        if(op!=="=" && number1!==null){
            operator=op;
            showArray();
        }
        return;
    }
    if(op==="="){
        if(number1===null) return;
        number2=getNum();
        outputDisplay.value=operate(number1,operator,number2);
        number1=null;
        operator=null;
        return;
    }

    if(number1!==null){
        number2=getNum();
        number1=operate(number1,operator,number2);
        outputDisplay.value=number1;
    } else {
        number1=getNum();
    }
    operator=op;
    showArray();
}

document.addEventListener('keydown',(e)=>{
    const key=e.key;
    if(key==="/"|| key==="Enter"){
        e.preventDefault();
    }
    if((key>="0" && key<="9") || key==="."){
        pushDigit(key);
        showArray();
    } else if(["+","-","*","/"].includes(key)){
        handleOperation(key);
    } else if(key==="Enter" || key==="="){
        handleOperation("=");
    } else if(key==="Backspace"){
        handleOperation("DEL");
    } else if(key==="Escape"){
        handleOperation("AC");
    }
});