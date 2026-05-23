const buttons = document.getElementsByTagName('button')
const display = document.getElementById("numberValue")
const errorMessage = document.getElementById("errorMessage")

function calculate(buttons) {
  let calcString = ""
  let actualValue = ""
  const buttonsLen = buttons.length

  for (let i = 0; i < buttonsLen; i++) {
    buttons[i].addEventListener("click", (event) => {
      actualValue = event.target.textContent

      switch (actualValue) {
        case '=':
          try {
            const res = eval(calcString)
            display.innerHTML = res
            calcString = res
            return
          } catch (err) {
            errorMessage.innerHTML = "Resultado inválido, limpe clicando em 'c'"
            errorMessage.className = "errorMessage"
            return
          }
        case 'c':
          display.innerHTML = "0"
          calcString = ""
          return
      }
      calcString += actualValue
      display.innerHTML = calcString
    })
  }

}

calculate(buttons)
