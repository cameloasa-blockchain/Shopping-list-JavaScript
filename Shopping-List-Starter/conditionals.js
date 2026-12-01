/**
Vilkor i JavaScript används för att styra flödet av programmet baserat på olika villkor. De vanligaste villkoren är if, else if och else. Här är några exempel på hur man kan använda dessa villkor:
1. If-sats: Används för att utföra kodblocket om villkoret är sant.
2. Else if-sats: Används för att kontrollera ytterligare villkor om det första villkoret är falskt.
3. Else-sats: Används för att utföra kodblocket om alla tidigare villkor är falska.

thruthy values: true, 1, 'string', [], {}, function() {}
falsy values: false, 0, '', null, undefined, NaN
 */

/*
console.log(Boolean(0)); // false
console.log(Boolean(1)); // true
console.log(Boolean(-1)); // true
console.log(Boolean('')); // false
console.log(Boolean('hello')); // true
console.log(Boolean(null)); // false
console.log(Boolean(undefined)); // false
console.log(Boolean(NaN)); // false
console.log(Boolean([])); // true
console.log(Boolean({})); // true
*/

/* if och else -else if
if - kontrollera vilkoret och kör kodblocket om villkoret är sant
else if - kontrollera ytterligare villkor om det första villkoret är falskt
else - kör kodblocket om alla tidigare villkor är falska
*/

const car = []

if(car){
    console.log('Car object exists');
}else{
    console.log('Car object does not exist');
}

const maxAge = 10;
const maxMileage = 100000;

if(maxAge > 10){
    console.log('Car is too old');
}else{
    console.log('Car is not too old');
}

// och - bägge villkoren måste vara sanna
if(maxAge < 10 && maxMileage < 100000){
    console.log('Car is in good condition');
}else if(maxAge < 10 && maxMileage > 100000){
    console.log('Car is too old');
}

// eller - minst ett av villkoren måste vara sant
if(maxAge < 15 || maxMileage < 100000){
    console.log('Car is in good condition');
}else if(maxAge < 10 && maxMileage > 100000){
    console.log('Car is too old');
}

// ternary operator - kortare syntax för if-else
const result = maxAge < 15 ? 'Car is in good condition' : 'Car is too old';
console.log(result);
const result2 = maxAge < 15 && maxMileage < 100000 ? 'Car is in good condition' : 'Car is too old';
console.log(result2);
const result3 = maxAge < 15 || maxMileage < 100000 ? 'Car is in good condition' : 'Car is too old';
console.log(result3);