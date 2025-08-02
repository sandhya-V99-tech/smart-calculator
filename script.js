let display = document.getElementById("display");

function append(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = "";
}

function backspace() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    display.value = eval(display.value);
  } catch {
    alert("Invalid Expression");
    display.value = "";
  }
}

function square() {
  if (display.value !== "") {
    display.value = Math.pow(parseFloat(display.value), 2);
  }
}

function sqrt() {
  if (display.value !== "") {
    display.value = Math.sqrt(parseFloat(display.value));
  }
}

function power() {
  let base = parseFloat(display.value);
  let exponent = prompt("Enter exponent:");
  if (!isNaN(base) && !isNaN(exponent)) {
    display.value = Math.pow(base, exponent);
  }
}

function sin() {
  display.value = Math.sin(toRadians(display.value)).toFixed(4);
}

function cos() {
  display.value = Math.cos(toRadians(display.value)).toFixed(4);
}

function tan() {
  display.value = Math.tan(toRadians(display.value)).toFixed(4);
}

function log() {
  display.value = Math.log10(parseFloat(display.value)).toFixed(4);
}

function toRadians(deg) {
  return deg * (Math.PI / 180);
}

// AGE CALCULATOR
function calculateAge() {
  const input = document.getElementById("birthdate").value;
  const output = document.getElementById("age-result");

  if (!input) {
    output.innerText = "Please select your birthdate!";
    return;
  }

  const birthDate = new Date(input);
  const today = new Date();

  let age = today.getFullYear() - birthDate.getFullYear();
  const month = today.getMonth() - birthDate.getMonth();

  if (month < 0 || (month === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }

  output.innerText = `Your age is ${age} years.`;
}
