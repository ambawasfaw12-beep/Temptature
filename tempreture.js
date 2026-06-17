const result = document.getElementById("result")
const sunbmit = document.getElementById("sunbmit")
const celsisu = document.getElementById("celsisu")
const fahrenheit = document.getElementById("fahrenheit")
let valueInput = document.getElementById("valueInput")

let temp

sunbmit.addEventListener("click", function () {

    valueInput = Number(valueInput.value)
    
    if (celsisu.checked) {
           temp = valueInput * 9/5 +32
        result.textContent = temp.toFixed(1) + "°F"
    }

    else if (fahrenheit.checked) {
        temp = (valueInput -32) *5/9
        result.textContent = temp
    }

    else {
        result.textContent = "Select a Unit"
    }
})