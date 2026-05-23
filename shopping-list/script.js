let items = {}

const itemText = document.getElementById("itemText")
const itemInput = document.getElementById("addItemInput")
const addItemButton = document.getElementById("addItemButton")
const itemListSection = document.getElementById("itemListSection")

addItemButton.addEventListener("click", () => {
  const itemValue = itemInput.value.trim()
  if (itemValue === "") return

  const itemId = `id-${Date.now()}`

  items[itemId] = itemValue

  createListSection(itemValue, itemId)

  itemInput.value = ""
})

function createListSection(itemValue, itemId) {
  const sectionId = `individualItemSection-${itemId} `

  const individualItemSection = document.createElement("section")
  individualItemSection.id = sectionId
  individualItemSection.className = "individualItemSection"

  const itemText = document.createElement("p")
  itemText.textContent = itemValue
  itemText.className = "itemText"

  const removeItemButton = document.createElement("button")
  removeItemButton.textContent = "Remover"
  removeItemButton.classList = "removeItemButton"

  removeItemButton.addEventListener("click", () => {
    removeItemSectionById(sectionId, itemId)
  })

  individualItemSection.appendChild(itemText)
  individualItemSection.appendChild(removeItemButton)

  itemListSection.appendChild(individualItemSection)

  console.log(items)
}

function removeItemSectionById(sectionId, itemId) {
  delete items[itemId]

  const elementToRemove = document.getElementById(sectionId)
  itemListSection.removeChild(elementToRemove)
}

