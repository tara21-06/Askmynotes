/*const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter first number: ", function(n1) {

  rl.question("Enter second number: ", function(n2) {

    n1 = Number(n1);
    n2 = Number(n2);

    if (n1 > n2) {
      console.log(n1);
    }
    else {
      console.log(n2);
    }

    rl.close();

  });

});*/

/*const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
rl.question("Enter the name: ") {

  rl.question("Enter second number: ", function(age) {
    n2 = Number(age);
if (age > 18){

}*/

/*const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter first number: ", function(n1) {

  rl.question("Enter second number: ", function(n2) {

    rl.question("Enter third number: ", function(n3) {

      n1 = Number(n1);
      n2 = Number(n2);
      n3 = Number(n3);

      let max;
      let min;

      if (n1 > n2 && n1 > n3) {
        max = n1;
      }
      else if (n2 > n1 && n2 > n3) {
        max = n2;
      }
      else {
        max = n3;
      }

      if (n1 < n2 && n1 < n3) {
        min = n1;
      }
      else if (n2 < n1 && n2 < n3) {
        min = n2;
      }
      else {
        min = n3;
      }

      console.log(max - min);

      rl.close();

    });

  });

});*/
/*const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter 3 numbers: ", (input) => {

  let arr = input.split(" ").map(Number);

  let n1 = arr[0];
  let n2 = arr[1];
  let n3 = arr[2];

  let max = n1;
  let min = n1;

  if (n2 > max) {
    max = n2;
  }

  if (n3 > max) {
    max = n3;
  }

  if (n2 < min) {
    min = n2;
  }

  if (n3 < min) {
    min = n3;
  }

  console.log(max - min);

  rl.close();

});*/
/*const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter 3 numbers: ", function(input) {

  let arr = input.split(" ");

  let n1 = Number(arr[0]);
  let n2 = Number(arr[1]);
  let n3 = Number(arr[2]);

  let max = Math.max(n1, n2, n3);
  let min = Math.min(n1, n2, n3);

  console.log(max - min);

  rl.close();

});*/
/*const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter 3 numbers: ", function(input) {

  let arr = input.split(" ").map(Number);

  let max = Math.max(...arr);
  let min = Math.min(...arr);

  console.log(max - min);

  rl.close();

});*/
/*const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
r1.question("enter no.of numbers: ",function(num){
rl.question("Enter  numbers: ", function(input) {
    r1.question("Enter target number: ",funtion(target) {


  let arr = input.split(" ");

  let n1 = Number(arr[0]);
  let n2 = Number(arr[1]);
  let n3 = Number(arr[2]);
  let n4 = Number(arr[3]);
arr.sort();
alert(arr);
let sum = Number(0)
for(i=0;i<arr.length;i++){
 
}*/
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let inputLines = [];

rl.on('line', (input) => {
    inputLines.push(input);
});

rl.on('close', () => {

    // First line -> size of array
    let n = Number(inputLines[0]);

    // Second line -> array elements
    let nums = inputLines[1].split(' ').map(Number);

    // Third line -> target
    let target = Number(inputLines[2]);

    for (let i = 0; i < n; i++) {

        for (let j = i + 1; j < n; j++) {

            if (nums[i] + nums[j] == target) {

                console.log(i, j);
                return;

            }

        }

    }

    console.log(-1);

});
