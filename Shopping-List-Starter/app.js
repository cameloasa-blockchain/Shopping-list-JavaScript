/* initializeApp is called when the DOM content is loaded. 
It sets up event listeners for the form submission and the clear button, 
and it also loads any existing shopping list items from local storage.
 */

// Select the form element from the DOM
const form = document.querySelector('form');
const input = document.querySelector('#item-input');
const groceryList = document.querySelector('.items');
const clearButton = document.querySelector('#clear');

function initializeApp() {}

function handleAddGrocery(e){
    e.preventDefault();
    const grocery = input.value;
    
    // if(grocery){}
    if(grocery.length > 0){
        // Skapa ett li element
        const li = document.createElement('li');
        // Lägg till texten ifrån textrutan i li elementet
        li.textContent = grocery;

        // Skapa en knapp och lägga den som ett barn till li element...
        const deleteButton = document.createElement('button');
        deleteButton.classList.add('btn-delete');

        // Skapa en ikon och placera den i knappen som ett barn
        const icon = document.createElement('ion-icon');
        // Sätt attributet name till värdet trash-bin-outline
        // allt enligt dokumentationen för ionicons...
        icon.setAttribute('name','trash-bin-outline')

        // Lägg till ikonen till knappen
        deleteButton.appendChild(icon);

        // Lägg till knappen till li elementet...
        li.appendChild(deleteButton);
        // Placera li elementet i groceryList(ul)
        groceryList.appendChild(li);
        // Töm input elementet
        input.value = '';
    }
}

function handleClearGroceryList(e){
    e.preventDefault();
    //groceryList.innerHTML = ''; -- Detta är en snabb lösning men inte den bästa.
    // Ta bort alla barn från groceryList using a while loop
    while(groceryList.firstChild){
        groceryList.removeChild(groceryList.firstChild);
    }
}

function handleGroceryItem(e){
    //console.log(e);
    //console.log(e.target.parentElement);

    //if(e.target.parentElement.classList.contains('btn-delete')){
    if(e.target.parentElement.classList.contains('btn-delete')){
        console.log('Delete button clicked');
        e.target.parentElement.parentElement.remove();
    }
}


//kopla händelse till functioanlitet
document.addEventListener('DOMContentLoaded',initializeApp);
form.addEventListener('submit', handleAddGrocery);
clearButton.addEventListener('click', handleClearGroceryList);
groceryList.addEventListener('click', handleGroceryItem);
