// Task 1: Array Manipulation Basics

let shoppingList = [];

function addItem(item) {
    shoppingList.push(item);
}

function removeLastItem() {
    shoppingList.pop();
}

function displayList () {
    for (let i = 0; i < shoppingList.length; i++) {
        console.log(shoppingList[i])
    }
}
////////////////////////////////////////////////////////////////////
// Task 2: Filter and Search an Array

function addItem(item) {
    let isDuplicate = shoppingList.some(
       (existingItem) => existingItem.toLowerCase() === item.toLowerCase());

    if (!isDuplicate) {
       shoppingList.push(item)
    }
}
function filterItems(searchTerm) {
        return shoppingList.filter((item) => 
            item.toLowerCase().includes(searchTerm.toLowerCase()) );
}
///////////////////////////////////////////////////////////////////
// Task 3: Render the List in the Browser


let itemInput = document.getElementById("item-input");
let addItemBtn = document.getElementById("add-btn");
let removeItemBtn = document.getElementById("remove-btn");
let shoppingListEl = document.getElementById("shopping-List");

function renderList() {
    shoppingListEl.innerHTML="";
    
    for (let i = 0; i < shoppingList.length; i++){
        let li = document.createElement("li");
        li.innerText = shoppingList[i];
        shoppingListEl.appendChild(li);
    }
}
addItemBtn.addEventListener("click", () => {
    let inputValue = itemInput.value.trim();

    if (inputValue !== "") {
        addItem(inputValue);
        renderList();
        itemInput.value = "";
    }
});

removeItemBtn.addEventListener("click", () => {
    removeLastItem();
    renderList();

});

