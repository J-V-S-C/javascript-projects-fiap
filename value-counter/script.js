const plusButton = document.getElementById("plusButton")
const minusButton = document.getElementById("minusButton")
const contentValue = document.getElementById("actualValue")
const errorMessage = document.getElementById("errorMessage")
let actualValue = 0

plusButton.addEventListener("click", () => {
  actualValue += 1
  contentValue.innerText = actualValue
})

minusButton.addEventListener("click", () => {
  if (actualValue <= 0) {
    errorMessage.innerHTML = "Valores negativos não são permitidos"
    errorMessage.className = "errorMessage"
    return
  }

  actualValue -= 1
  contentValue.innerHTML = actualValue
})

