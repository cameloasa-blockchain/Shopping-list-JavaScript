/* initializeApp is called when the DOM content is loaded. 
It sets up event listeners for the form submission and the clear button, 
and it also loads any existing shopping list items from local storage.
 */

// Select the form element from the DOM
const form = document.querySelector('form');
const input = document.querySelector('#item-input');
const groceryList = document.querySelector('.items');

function initializeApp() {}

function handleAddGrocery(e){
    e.preventDefault();
    //console.log(e);
    
    const grocery = input.value;

    // Check if the input is not empty
    // man kan skriva också som if(grocery) pga att en tom sträng är falsy
    if(grocery.length > 0){
        // skapa ett li element
        const li = document.createElement('li');
        //lägg till texten i texruta i li elementet
        li.textContent = grocery;
        // placere li elelemten in i ul elementet (groceryList)
        groceryList.appendChild(li);
        // rensa inputfältet
        input.value = '';
    }
}

//kopla händelse till functioanlitet
document.addEventListener('DOMContentLoaded',initializeApp);
form.addEventListener('submit', handleAddGrocery);