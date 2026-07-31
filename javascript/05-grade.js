let score = parseInt(prompt("Enter the student's score (0-100):"));

if (score >= 90 && score <= 100) {
    console.log("Grade: A");
} else if (score >= 80 && score < 90) {
    console.log("Grade: B");
} else if (score >= 70 && score <= 79) {
    console.log("Grade: C");
} else if (score >= 60 && score <= 69) {
    console.log("Grade: D");
} else if (score >= 50 && score <= 59) {
    console.log("Grade: E");
} else if (score >= 0 && score <= 49) {
    console.log("Grade: FAIL");
} else {
    console.log("Invalid score! Please enter a score between 0 and 100.");
}