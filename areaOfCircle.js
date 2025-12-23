const radius = [3, 1, 4, 2];

const calculateArea = function (radius) {
  const output = [];
  for (let i = 0; i < radius.length; i++) {
    output.push(Math.PI * radius[i] * radius[i]);
  }
  return output;
};

console.log(calculateArea(radius));
//the code is fine
//If we have to calculate circumference of circle

const calculateCircumference = function (radius) {
  const output = [];
  for (let i = 0; i < radius.length; i++) {
    output.push(2 * Math.PI * radius[i]);
  }
  return output;
};

console.log(calculateCircumference(radius));

//if we have to calulate diameter  of circle

const calculateDiameter = function (radius) {
  const output = [];
  for (let i = 0; i < radius.length; i++) {
    output.push(2 * radius[i]);
  }
  return output;
};

console.log(calculateDiameter(radius));

//but this is not a good way
//what interview expects in a modular way
//reusable

//Problems
//DRY
//Dont repeat yourself
//Can we make it a reusable way

//but this code is not good lot of duplications is there
//follow best practices
