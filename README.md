# Lab 2: Array Manipulation — Shopping List

A simple, interactive shopping list web application built with HTML, Bootstrap 5, and JavaScript. This project practices core JavaScript array methods (`push()`, `pop()`, `filter()`, `includes()`, and `some()`) and connects them to the DOM so users can dynamically add and remove items in the browser.

## Features
- **Add Items:** Enter an item into the input field and click **Add Item** to add it to the shopping list.
- **Duplicate Prevention:** Automatically checks existing items (case-insensitive) so the same item is not added twice.
- **Remove Last Item:** Click **Remove Last Item** to remove the most recently added item from both the array and the webpage.
- **Search & Filter:** Includes a `filterItems(searchTerm)` function that performs a case-insensitive search across the array.
- **Responsive Dark/Blue UI:** Styled with Bootstrap 5 for a clean, centered layout.

## Technologies Used
- **HTML5**
- **Bootstrap 5**
- **JavaScript (ES6)**

## How to Run
1. Clone or download this repository.
2. Open `index.html` in your browser (or use the **Live Server** extension in VS Code).
3. Type an item into the text box and click **Add Item** to build your list, or click **Remove Last Item** to delete the last entry.

---

## Reflection Questions

### 1. How did array methods like `push()` and `filter()` help you manipulate data in this activity?
Array methods made it easy to update and search the shopping list without writing long manual loops. `push()` let me add new items directly to the end of the `shoppingList` array, and `pop()` removed the last item cleanly. `filter()` helped me search through the list and return a new array of matching items without changing the original shopping list.

### 2. What challenges did you face when trying to filter and search for items in the array?
One challenge was handling case sensitivity so that searching for `"apple"` would still match `"Apple"`. Using `.toLowerCase()` on both the stored item and the search term solved that issue. Another challenge was making sure duplicate items were blocked properly and keeping the HTML list in sync with the JavaScript array whenever items were added or removed.

### 3. How would you modify this code to make it more efficient or user-friendly?
To make the app more user-friendly, I would connect the `filterItems()` function to a live search bar on the webpage so users can see filtered results as they type instead of only in the console. I would also add support for pressing the **Enter** key to submit items, individual delete buttons next to each item, and `localStorage` so the shopping list stays saved after refreshing the page.

## Author
-**cedrick Mbuyamba**

