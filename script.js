function multiplyNumbers() {
  // Get input values
  let number1 = document.getElementById("num1").value;
  let number2 = document.getElementById("num2").value;

  // Convert string input to numbers
  number1 = parseFloat(number1);
  number2 = parseFloat(number2);

  // Check for valid input
  if (isNaN(number1) || isNaN(number2)) {
    document.getElementById("result").innerText = "Please enter valid numbers!";
    return;
  }

  // Multiply and show result
  let product = number1 * number2;
  document.getElementById("result").innerText = `Result: ${product}`;
}
