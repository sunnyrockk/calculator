
    let display = document.getElementById("display");
    let currentInput = "0";

    function updateDisplay() {
      display.innerText = currentInput;
    }

    function appendNumber(num) {
      if (currentInput === "0") {
        currentInput = num;
      } else {
        currentInput += num;
      }
      updateDisplay();
    }

    function appendOperator(op) {
      let lastChar = currentInput.slice(-1);
      if ("+-*/".includes(lastChar)) {
        currentInput = currentInput.slice(0, -1) + op;
      } else {
        currentInput += op;
      }
      updateDisplay();
    }

    function clearDisplay() {
      currentInput = "0";
      updateDisplay();
    }

    function calculateResult() {
      try {
        currentInput = eval(currentInput).toString();
      } catch {
        currentInput = "Error";
      }
      updateDisplay();
    }
    function backspace() {
  if (currentInput.length > 1) {
    currentInput = currentInput.slice(0, -1);  // remove last char
  } else {
    currentInput = "0";  // if only one digit left, reset to 0
  }
  updateDisplay();
}
