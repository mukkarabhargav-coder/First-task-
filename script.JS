Section 1
//What is the output?
var a = 10;
a = 15;
console.log(a); 15
//What happens here?
let b = 20;
//let b = 30;
console.log(b); // Error: Identifier 'b' has already been declared
//What is the output?
const c = 50;
console.log(c);50
//Identify error:
const x = 10;
x = 20;
console.log(x); // Error: Assignment to constant variable
//Output?
var p = 5;
var p = 10;
console.log(p);10
//Output?
let q = 25;
q = q + 10;
console.log(q);35
//Output?
const r = 7;
console.log(r + 3);10
//Fill correct keyword:
___ a = 10;var a = 10; 

-----------------------------------------------------------------------------------------
 Section 2

1️⃣ Which method prints normal output?

✔ console.log()
Used for general messages, debugging, and normal output.

2️⃣ Which method shows warning?

✔ console.warn()
Displays a yellow warning message in the console.

3️⃣ Which method shows error?

✔ console.error()
Displays a red error message in the console.

4️⃣ What does this do?

javaScript

---------------------------------------------------------------------------------------------------------
 Section 3

13. Output?

let a = "hello";
console.log(typeof a);

Answer "string"

14. Output?
let b = 100;
console.log(typeof b);

Answer "number"

15. Output?

let c = false;
console.log(typeof c);

Answer "boolean"

16. Output?

let d;
console.log(d);

Answer "undefined"

17. What is type of null?

JavaScript says:

typeof null

Answer "object"
(This is a known JavaScript bug, but still the correct answer.)

18. Convert string to number: "25"

Method 1: Number()
Number("25")   // 25
Method 2: parseInt()
parseInt("25") // 25
Method 3: Unary + operator
+"25" // 25
--------------------------------------------------------------------------------------------
Section 4

19. Create array of 3 fruits

let fruits = ["apple", "banana", "mango"];
20. Output?

let arr = ["a","b","c"];
console.log(arr[1]);

 Answer: b

21. Output?

let arr = ["x","y","z"];
console.log(arr[arr.length - 1]);

 Answer: z

22. How to get first element?

arr[0];

 Answer: Use index 0

23. Output?

let arr = ["apple","banana"];
console.log(arr.length);

 Answer: 2

24. Add new element to array

arr.push("orange");

OR

arr[arr.length] = "orange";

--------------------------------------------------------------------------------
Section 5

25 Create object with name & age

let person = {
  name: "Bhargav",
  age: 29   
};
26. Output?

let obj = {name:"Bhargav"};
console.log(obj.name);

 Answer: Bhargav

27. Output?

let obj = {
  fruits: ["apple","banana"]
};
console.log(obj.fruits[1]);

 Answer: banana

28. How to access last element inside object array?

If the object is:

let obj = {
  fruits: ["apple","banana","mango"]
};

Use:

obj.fruits[obj.fruits.length - 1];

 Answer: obj.fruits[obj.fruits.length - 1]

 ----------------------------------------------------------------
Section 6

29. Output?
console.log(5 + 3);

 Answer: 8

30. Output?
console.log(10 % 3);

 Answer: 1

31. Output?
console.log(2 ** 3);

 Answer: 8

32. Output?
console.log(10 / 2);

 Answer: 5
 ----------------------------------------------------------------------------------
Section 7

33. Output?
let a = 5;
a++;
console.log(a);

 Answer: 6


34. Output?
let b = 5;
let c = b++;
console.log(b, c);

 Answer: 6 5
(b becomes 6, c gets 5)

35. Output?
let x = 5;
let y = ++x;
console.log(x, y);.

 Answer: 6 6

36. Output?
let m = 3;
let n = m--;
console.log(m, n);

 Answer: 2 3
 ----------------------------------------------------------------------
Section 8

37. Output?
console.log(5 == "5");

 Answer: true

38. Output?
console.log(5 === "5");

 Answer: false

39. Output?
console.log(true && false || true);

Step-by-step:

true && false → false
false || true → true

 Answer: true
 -------------------------------------------------------------------------
Section 9

40. Output?
5 > 3 ? console.log("Yes") : console.log("No");

Since 5 > 3 is true:

 Output: Yes