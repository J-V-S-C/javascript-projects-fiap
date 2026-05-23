const lightElement = document.getElementById("light")
const switchButton = document.getElementById("switchButton")
let isActivated = true

switchButton.addEventListener("click", () => {
  isActivated = !isActivated

  if (isActivated) {
    lightElement.src = "./public/light-on.jpg"
    switchButton.innerHTML = "Desativar"
  } else {
    lightElement.src = "./public/light-off.jpg"
    switchButton.innerHTML = "Ativar"
  }
})

