// // Practice 2
// let command = "Welcome TO My Project";
// console.log(command);
// alert(command);

// // Practice 3
// let a = prompt("Enter first number:");
// let b = prompt("Enter second number:");

// a = Number(a);
// b = Number(b);

// // Ask user which operation
// let operation = prompt("Which operation do you want? (+, -, *, /)");

// let result;

// if (operation === "+") {
//     result = a + b;
// } 
// else if (operation === "-") {
//     result = a - b;
// } 
// else if (operation === "*") {
//     result = a * b;
// } 
// else if (operation === "/") {
//     result = a / b;
// } 
// else {
//     alert("Invalid operation!");
// }

// if (result !== undefined) {
//     alert("Your Answer = " + result);
// }

age = 20;
name = "soban";

console.log("my name is "+ name + " and muy age is "+ age );



let studentsName = ["soban", "summaira", "nomann", "taqi", "rafay", "khansa"];
let user_input = prompt("ENTER YOUR NAME : ");

// ---------- SPECIAL CASE: RAFAY ----------
if (user_input === "rafay") {
    alert(
        "GENDER: MALE\n" +
        "NAME: Rafay\n" +
        "FATHER NAME: Ashfaq Hussain\n" +
        "AGE: 20\n" +
        "NUMBER: 03166670955"
    );
    console.log("You are passed 🅿️");
}

// ---------- SPECIAL CASE: KHANSA ----------
else if (user_input === "khansa") {
    alert(
        "GENDER: FEMALE\n" +
        "NAME: Khansa\n" +
        "FATHER NAME: Ashfaq\n" +
        "AGE: 16\n" +
        "NUMBER: 0301-5566778"
    );
    console.log("You are passed 🅿️");
}

// ---------- SPECIAL CASE: SOBAN ----------
else if (user_input === "soban") {
    alert(
        "GENDER: MALE\n" +
        "NAME: Soban\n" +
        "FATHER NAME: ASHFAQ HUSSAIN\n" +
        "AGE: 20\n" +
        "NUMBER: 03303263579"
    );
    console.log("You are passed 🅿️");
}

// ---------- SPECIAL CASE: ALI ----------
else if (user_input === "summaira") {
    alert(
        "GENDER: FEMALE\n" +
        "NAME:         SUMMAIRA\n" +
        "FATHER NAME : MUHAMMAD HANIEF\n" +
        "AGE: 46\n" +
        "NUMBER: 034569112334"
    );
    console.log("You are passed 🅿️");
}

// ---------- SPECIAL CASE: TAQI ----------
else if (user_input === "taqi") {
    alert(
        "GENDER: MALE\n" +
        "NAME: Taqi\n" +
        "FATHER NAME: BASHIR\n" +
        "AGE: 22\n" +
        "NUMBER: 0302-7788990"
    );
    console.log("You are passed 🅿️");
}

// ---------- SPECIAL CASE: NOMANN (NO DETAILS) ----------
else if (user_input === "nomann") {
    alert(
        "GENDER: MALE\n" +
        "NAME: NOMAN\n" +
        "FATHER NAME: TEHSEEM\n" +
        "AGE: 27\n" +
        "NUMBER: 0302-7788549"
    );
}

// ---------- NAME NOT FOUND ----------
else {
    console.log("You are failed ❌");
}
