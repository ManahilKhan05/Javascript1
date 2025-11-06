// CHAPTER#1
// Alert1

alert("Manahil");
alert("Khan");
alert("manahil.k0504@gmail.com");
alert('03********5');
alert("java123");

2

alert("You're learning Javascript!");

3

alert("Hello! Welcome to my webpage!")

// CHAPTER2
// 1

var myName;

// 2
// Step1

var x;

// Step2

var x = "4";

// 3

var teamName = "Jawan Pakistan"
alert(teamName)

// 4

var bestMan = "Cedric"

// CHAPTER3
// 1

var caseQty;

// 2

var caseQty;
var caseQty = 144;

// 3

var num = 9

// 4

var x;
var x = 2 + 15

// 5

var merchTotal = 100;
var shippingCharge = 10; 
var orderTotal = merchTotal + shippingCharge
orderTotal = 110

// 6

var num = 50;
var num = num + 40

// Variable Names: Legal & Illegal
// 1

var x, y, z

// 3
// a

document.write("<h2>" + "Rules for naming JS variables" + "</h2>")

document.write("Variable names can only contain: numbers, $, _ and letters <br>")

document.write("Variable must begin with a: letter, $ or _ <br>")

document.write("Variable names are case sensitive <br>")

document.write("Variable names should not be JS keywords <br><br>")

// MATH EXPRESSIONS Assignment 5
// 1

document.write("<h2>" + "Math Expressions" + "</h2>")

var x = 3;
var y = 5;
var z = x + y;
document.write("Sum of 3 and 5 is" + " " + z + "<br>")

// 2

var x = 3;
var y = 5;
var z = y - x;
document.write("Subtraction of 3 and 5 is" + " " + z + "<br>")

var x = 3;
var y = 5;
var z = x * y;
document.write("Multiplication of 3 and 5 is" + " " + z + "<br>")

var x = 3;
var y = 5;
var z = x / y;
document.write("Division of 3 and 5 is" + " " + z + "<br>")

var x = 3;
var y = 5;
var z = x % y;
document.write("Modulus of 3 and 5 is" + " " + z + "<br><br>")

// 3
// a

var a;

// b

document.write("Value after variable declaration is:" + " " + a + "<br>")

// c

var a = 5;

// d

document.write("Initial value:" + " " + a + "<br>")

// e

var a = ++a;

// f

document.write("Value after increment is:" + " " + a + "<br>")

// g

var a = a + 7;

// h

document.write("Value after addition is:" + " " + a + "<br>")

// i

var a = --a

// j

document.write("Value after decrement is:" + " " + a + "<br>")

// k

var a = a % 3;

// l

document.write("The remainder is:" + " " + a + "<br><br>")

// 4

var ticketprice = 600;
var total = ticketprice * 5

document.write("Total cost of buying 5 tickets to a movie is:" + " " + total + "PKR" + " " + "<br>")

// 5

var number = 6;

document.write("<h2> Table of" + " " + number + "</h2> <br>")

document.write(number + " " + "x 1 =" + " " + (number*1) + "<br>")
document.write(number + " " + "x 2 =" + " " + (number*2) + "<br>")
document.write(number + " " + "x 3 =" + " " + (number*3) + "<br>")
document.write(number + " " + "x 4 =" + " " + (number*4) + "<br>")
document.write(number + " " + "x 5 =" + " " + (number*5) + "<br>")
document.write(number + " " + "x 6 =" + " " + (number*6) + "<br>")
document.write(number + " " + "x 7 =" + " " + (number*7) + "<br>")
document.write(number + " " + "x 8 =" + " " + (number*8) + "<br>")
document.write(number + " " + "x 9 =" + " " + (number*9) + "<br>")
document.write(number + " " + "x 10 =" + " " + (number*10) + "<br>")

// 6

var celsius = 25;
var fahrenheit = (celsius * 9/5) + 32;
document.write("<h2> CELSIUS & FAHRENHEIT </h2> <br>")
document.write("25°C in Fahrenheit is" + " " + fahrenheit + "°F" + "<br>")

var fahren = 70;
var cels = (fahren - 32) * 5/9;
document.write("70°F in Celsius is" + " " + cels + "°C" + "<br>")

// 7

var priceitem1 = 650;
var priceitem2 = 100;
var quan1 = 3;
var quan2 = 7;
var shipping = 100;
var totalcost = (priceitem1 * quan1) + (priceitem2 * quan2) + shipping

document.write("<h2> Shopping Cart </h2> <br>")
document.write("Price of Item 1 is" + " " + priceitem1 + "<br>")
document.write("Price of Item 2 is" + " " + priceitem2 + "<br>")
document.write("Quantity of Item 1 is" + " " + quan1 + "<br>")
document.write("Quantity of Item 1 is" + " " + quan2 + "<br>")
document.write("Shipping Charges are" + " " + shipping + "<br>")
document.write("Total Cost of your order is" + " " + totalcost + "<br>")


// 8

var totalmarks = 980;
var marksobtained = 804;
var percentage = (marksobtained / totalmarks) * 100

document.write("<h2> Marks Sheet </h2> <br>")
document.write("Total Marks :" + " " + totalmarks + "<br>")
document.write("Marks Obtained :" + " " + marksobtained + "<br>")
document.write("Percentage :" + " " + percentage + "%" + "<br>")



// 9

var dollar = 104.80;
var riyal = 28;
var totalcurrency = (10 * 104.80) + (25 * 28)
document.write("<h2> Currency in PKR </h2> <br>")
document.write("Total Currency in PKR is" + " " + totalcurrency + "<br>")

// 10

var num = 5;
var calculation = (num + 5) * 10 / 2
document.write("<h2> Calculations </h2> <br>")
document.write("Result :" + " " + calculation + "<br>")

// 11

var currentyear = 2016;
var birthyear = 1992;
var age = currentyear - birthyear
document.write("<h2> Age Calculator </h2> <br>")
document.write("Current Year:" + " " + currentyear + "<br>")
document.write("Birth Year:" + " " + birthyear + "<br>")
document.write("Age:" + " " + age + "<br>")

// 12

var radius = 20;
var pi = 3.142;
var circumference = 2 * pi * radius;
var area = pi * radius * radius
document.write("<h2> The Geometrizer </h2> <br>")
document.write("Radius of a circle :" + " " + radius + "<br>"  )
document.write("Circumference of a circle :" + " " + circumference + "<br>"  )
document.write("Area of a circle :" + " " + area + "<br>"  )


// 13

var snack = "chocolatechip";
var currentage = 15;
var maxage = 65;
var perday = 3;
var yearsleft = maxage - currentage
var totalnum = yearsleft * perday;
document.write("<h2> The Lifetime Supply Calculator </h2> <br>")
document.write("Fav Snack :" + " " + snack + "<br>")
document.write("Current Age :" + " " + currentage + "<br>")
document.write("Max Age :" + " " + maxage + "<br>")
document.write("Amount of Snacks per day :" + " " + perday + "<br>")
document.write("You will need" + " " + totalnum + " " + "chocolate chip to last you until the ripe old age of" + " " + maxage + "<br>")

// MATH EXPRESSION Assignment 6
// 1

var e = 10;
document.write("<h2> Increment & Decrement </h2> <br>")
document.write("The value of e is" + " " + e + "<br>")
document.write("The value of ++e is" + " " + ++e + "<br>")
document.write("Now the value of e is" + " " + e + "<br>")
document.write("The value of e++ is" + " " + e++ + "<br>")
document.write("The value of e is" + " " + e + "<br>")
document.write("The value of --e is" + " " + --e + "<br>")
document.write("The value of e is" + " " + e + "<br>")
document.write("The value of e-- is" + " " + e-- + "<br>")
document.write("The value of e is" + " " + e + "<br>")

// 2

var a = 2;
var b = 1;
var result = --a + --b + ++b + --b;

// var a = --a;
// (Value = 1)

// --a + --b 
// (b becomes 0)
// (1 + 0 = 1)

// --a + --b + ++b
// (b becomes 0)
// (1 + 0 + 1 = 2)

// --a + --b + ++b + b--
// (b becomes 0)
// (1 + 0 + 1 + 0 = 2)

document.write("<h2> Step By Step </h2> <br>")
document.write("a is" + " " + a + "<br>")
document.write("b is" + " " + b + "<br>")
document.write("result is" + " " + result)

// 3

var name = prompt("Enter your name:");
document.write("<h2> Greeting </h2> <br>")
document.write("Hello!" + " " + name + " " + "Welcome!");

// 5

var number = prompt("Enter a number for multiplication table:");

document.write("<h2> Table of" + " " + number + "</h2> <br>")

document.write(number + " " + "x 1 =" + " " + (number*1) + "<br>")
document.write(number + " " + "x 2 =" + " " + (number*2) + "<br>")
document.write(number + " " + "x 3 =" + " " + (number*3) + "<br>")
document.write(number + " " + "x 4 =" + " " + (number*4) + "<br>")
document.write(number + " " + "x 5 =" + " " + (number*5) + "<br>")
document.write(number + " " + "x 6 =" + " " + (number*6) + "<br>")
document.write(number + " " + "x 7 =" + " " + (number*7) + "<br>")
document.write(number + " " + "x 8 =" + " " + (number*8) + "<br>")
document.write(number + " " + "x 9 =" + " " + (number*9) + "<br>")
document.write(number + " " + "x 10 =" + " " + (number*10) + "<br>")

// 6

var sub1 = prompt("Enter first subject name:");
var sub2 = prompt("Enter second subject name:");
var sub3 = prompt("Enter third subject name:");
var total = 100;
var sub1marks = +prompt("Enter first subject marks:");
var sub2marks = +prompt("Enter second subject marks:");
var sub3marks = +prompt("Enter third subject marks:");
var totalobt = sub1marks + sub2marks + sub3marks;
var percentage = (totalobt / 300) * 100;

document.write("<h2> Marks Sheet </h2> <br>")
document.write("<h2> Subject | Total | Marks Obt | Percentage </h2> <br>")
document.write(sub1 + " " + total + " " + sub1marks + " " + sub1marks + "% <br>")
document.write(sub2 + " " + total + " " + sub2marks + " " + sub2marks + "% <br>")
document.write(sub3 + " " + total + " " + sub3marks + " " + sub3marks + "% <br>")
document.write(" " + " " + 300 + " " + totalobt + " " + percentage + "% <br>")






























