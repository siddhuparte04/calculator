const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");
let history = []
let historydiv = document.getElementById("historydiv")

buttons.forEach(button =>{
    button.addEventListener("click", () =>{
        let value = button.innerHTML;
        
        if(value === "c"){
            display.value = "";
        }
        else if(value === "="){
            display.value = eval(display.value);
            history.unshift(display.value);
            historydiv.innerHTML = ""
            history.forEach(item => {
                const p = document.createElement("p");
                p.innerHTML = item
                historydiv.appendChild(p);
            })
            
        }
        else{
            display.value = display.value + value;
        }
    })
})