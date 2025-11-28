var fullName = prompt("Enter Full Name");
var rollNumber = prompt("Enter Roll Number");
var urdu = parseInt(prompt("Obtain Marks in Urdu"));
var english = parseInt(prompt("Obtain Marks in English"));
var maths = parseInt(prompt("Obtain Marks in Maths"));
var science = parseInt(prompt("Obtain Marks in Science"));
var pakStudies = parseInt(prompt("Obtain Marks in Pak studies"));

var onePaperMarks = 100;
var totalMarks = 500;
var obtainMarks = urdu + english + maths + science + pakStudies;
var percentage = obtainMarks/totalMarks * 100;
var grade;

console.log("Full name: " + fullName)
console.log("Roll number: " + rollNumber)
console.log("You got: " + urdu + " out of " + onePaperMarks + " in Urdu")
console.log("You got: " + english + " out of " + onePaperMarks + " in English")
console.log("You got: " + maths + " out of " + onePaperMarks + " in Maths")
console.log("You got: " + science + " out of " + onePaperMarks + " in Science")
console.log("You got: " + pakStudies + " out of " + onePaperMarks + " in Pak studies")
console.log("Obtain marks is: " + obtainMarks + " out of " + totalMarks)
console.log("Percentage is: " + percentage + "%")


if (percentage >= 90 && percentage <= 100) {
  console.log("Your grade is: A+");
}else if (percentage >= 80 && percentage <= 89) {
  console.log("Your grade is: A");
}else if (percentage >= 70 && percentage <= 79) {
  console.log("Your grade is: B");
}else if (percentage >= 60 && percentage <= 69) {
  console.log("Your grade is: C");
}else if (percentage >= 50 && percentage <= 59) {
  console.log("Your grade is: D");
}else if (percentage >= 40 && percentage <= 49) {
  console.log("Your grade is: E");
}else if (percentage < 40) {
  console.log("Your grade is: F");
}