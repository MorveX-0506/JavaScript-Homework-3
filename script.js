// Задание 1

var number = +prompt("Введите число");

if (number == 1) {
    alert("1 banana");
} else if (number > 1) {
    alert(number + " bananas");
}



// Задание 2
var number = +prompt("Введите число");
var sum = 0;

for (var i = 1; i <= number; i++) {
    if (i % 2 == 0) {
        sum = sum + i;
    }
}

console.log(sum);



// Задание 3

var number = +prompt("Введите число");
var degree = +prompt("Введите степень");

var result = 1;

for (var i = 1; i <= degree; i++) {
    result = result * number;
}

alert(result);

