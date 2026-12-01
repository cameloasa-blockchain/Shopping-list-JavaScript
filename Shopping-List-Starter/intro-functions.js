/**
Functioner/metoder är ett sätt att grupera kod som kan återanvända kod i en applikation.
- 3 olika sätt att skapa functioner på i JavaScript är.
1. Function Declaration
2. Function Expression
3. Arrow Function
 */

/*Kan köras innan de är definerade tack vore hoisting */
writeToConsole(); // Anropar funktionen


/* Function Declaration
-namgivna functioner som kan anropas innan de är definierade i koden.
-skapar en function som inte tar argument
Kan köras innan de är definerade tack vore hoisting
 */
function writeToConsole(){
    // Kod som ska köras när funktionen anropas logic
    console.log("Write to console running.");
}

//writeToConsole(); // Anropar funktionen

/*2. Function Expression
-annonyma functioner som inte kan anropas innan de är definierade i koden.
*/
const writeToLogWithArgument = function(argument){
    console.log('Write to log with argument: ' + argument);
};

writeToLogWithArgument('Cami');
writeToLogWithArgument('Zoe'); // Anropar funktionen med ett argument

const sum = function(x, y){
    const value = x+y
    console.log('Sum of ' + x + ' and ' + y + ' is: ' + value);
}

const result = sum(5, 10); // Anropar funktionen med två argument

/*3. Arrow Function

*/
/*
const writeToLogWithArrowFunction = (argument) => {
    console.log('Write to log with arrow function: ' + argument);
};
writeToLogWithArrowFunction('Cami');
writeToLogWithArrowFunction('Zoe'); // Anropar funktionen med ett argument
*/

//1. vi skapar en variabel 
const movies = ['The Matrix', 'Inception', 'Interstellar', 'The Dark Knight'];

/*
function listMovies(movies){
    return movies
}

const myMovies = listMovies(movies); // Anropar funktionen med ett argument
console.log(myMovies); // Anropar funktionen med ett argument
*/

//2. skapar en arrow function som tar ett argument och returnerar det
const listMovies = () => {
    return movies;
}

const myMovies = listMovies(movies); // Anropar funktionen med ett argument
console.log(myMovies); // Anropar funktionen med ett argument

const getMovie = (index) => {
    return movies[index];
}

console.log(getMovie(2)); // Anropar funktionen med ett argument