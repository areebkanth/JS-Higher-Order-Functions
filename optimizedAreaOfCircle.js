const radius = [3, 1, 4, 2];

const area= function(radius) {
    return Math.PI * radius* radius;
}
const circumference= function (radius) {
    return 2* Math.PI * radius;
}
const diameter= function (radius) {
    return 2*radius;
} 


const calculate= function (radius,logic ) {

    const output =[];
    for(let  i =0;i<radius.length;i++) {
        output.push(logic(radius[i]));
    }
    return output;
};
//We dan do same above thing using map 
//map iterate over each of the things above and return us the output 
//creates an new aray and iterate over each of radius and returns as the output 
console.log(radius.map(area));

console.log(calculate(radius,area));
// console.log(calculate(radius,circumference));
// console.log(calculate(radius,diameter));

//Optimized code 
//Functional programming is huge 
//Coding round interview you have to right this way 
//Abstarcted code in smaller functions 
//reusability,modularity these are important things 

//Another way of doing similar to map 

//For argument sake making it exactly similar to map we need to put function calculate in Array Proptotype 
//this function calculate it will be available in all arrays just like .map its similar to that 
//this is polyfill for map 
// Array.prototype calculate= function(logic) {
//      const output =[];
//     for(let  i =0;i<this.length;i++) {
//         output.push(logic(this[i]));
//     }
//     return output;
// }
// console.log(radius.calculate(area));


//RECAP

//A function which takes another function as input to itself  or returns a function is known as higher order function 
//A function which is passed is known as callback function which is called sometime else 