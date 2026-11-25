// Task 1: Array Manipulation Basics


let itemInput = document.getElementById("item-input");
let addItemBtn = document.getElementById("add-btn");
let removeItemBtn = document.getElementById("remove-btn");
let shoppingList = document.getElementById("shopping-List");

addItemBtn.addEventListener("click", () => {
  
    let inputValue = itemInput.value ;

  let li = document.createElement("li");
  li.innerText = inputValue;
  shoppingList.appendChild(li);
  itemInput.value = "";
});

removeItemBtn.addEventListener("click", () => {
  
    if(shoppingList.lastElementChild){
        shoppingList.removeChild(shoppingList.lastElementChild)
    }
});

function displayList(){
    for (let i = 0; i < shoppingList.clientHeight; i++){
        console.log(shoppingList)
    }
} 