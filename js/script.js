let logbox = document.getElementById("logbox");
let numinput = document.getElementById("numinput");
let pininput = document.getElementById("pininput");
let enterbtn = document.getElementById("enterbtn");
let errortext = document.getElementById("errortext");
let dashbox  = document.getElementById("dashbox");

// ==================================================

enterbtn.addEventListener("click", () =>{
    if (numinput.value === "12345678910" && pininput.value === "1234") {
        logbox.style.display = "none"
        dashbox.style.display = "block"
    } 
    else{
        errortext.removeAttribute("hidden")
    }
});


// ===================================================

let toggbtn = document.getElementById("toggbtn");
let addinput = document.getElementById("addinput");
let addbtn = document.getElementById("addbtn");
let outinput = document.getElementById("outinput");
let outbtn = document.getElementById("outbtn");
let balance = document.getElementById("balance");
let emptytext = document.getElementById("emptytext")

// ==================================================

toggbtn.addEventListener("click", () => {
    addinput.style.display = "block"
    addbtn.style.display = "block"
    outinput.style.display = "block"
    outbtn.style.display = "block"
});

addbtn.addEventListener("click", () => {
    let cash = parseInt(addinput.value)
    let bamount = parseInt(balance.innerText)

    let result = bamount + cash
    balance.innerText = result
    addinput.value = ""
    

});

outbtn.addEventListener("click", () => {
    let cash = parseInt(outinput.value)
    let bamount = parseInt(balance.innerText)

    let result = bamount - cash
     balance.innerText = result
     outinput.value = ""

 });


// =================================================

