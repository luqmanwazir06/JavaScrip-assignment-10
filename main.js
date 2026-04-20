
let allowedNames = ["luqman", "rasheed", "nowshad", "noorullah", "afnan", "sajjad"];
let userName = prompt("Enter Your Name");

if (allowedNames.includes(userName)) {
    let rollNumber = Math.floor(Math.random() * 100000);
    alert("Name Verified \n" + 
          "Name: " + userName + "\n" + 
          "Roll Number: " + rollNumber);
} else {
    alert("Invalid Name");
}