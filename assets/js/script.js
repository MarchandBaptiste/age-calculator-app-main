const btn = document.querySelector(".btn");
const yearsResult = document.querySelector(".years");
const monthsResult = document.querySelector(".months");
const daysResult = document.querySelector(".days");

const dayInput = document.querySelector("#day");
const monthInput = document.querySelector("#month");
const yearInput = document.querySelector("#year");

function showError(input, message) {
  const parent = input.parentElement;
  parent.classList.add("error");
  const errorDisplay = parent.querySelector(".error-msg");
  if (errorDisplay) errorDisplay.innerText = message;
}

function valid() {
  const day = parseInt(dayInput.value);
  const month = parseInt(monthInput.value);
  const year = parseInt(yearInput.value);
  const currentYear = new Date().getFullYear();
  let isValid = true;

  document.querySelectorAll(".input-group").forEach((el) => el.classList.remove("error"));

  [dayInput, monthInput, yearInput].forEach((input) => {
    if (!input.value.trim()) {
      showError(input, "This field is required");
      isValid = false;
    }
  });

  if (!isValid) return false;

  if (day < 1 || day > 31) {
    showError(dayInput, "Must be a valid day");
    isValid = false;
  }
  if (month < 1 || month > 12) {
    showError(monthInput, "Must be a valid month");
    isValid = false;
  }
  if (year > currentYear) {
    showError(yearInput, "Must be in the past");
    isValid = false;
  }

  const dateCheck = new Date(year, month - 1, day);
  if (dateCheck.getMonth() !== month - 1 || dateCheck.getDate() !== day) {
    showError(dayInput, "Must be a valid date");
    isValid = false;
  }

  return isValid;
}

function calculAge(d, m, y) {
  const today = new Date();
  const birthDate = new Date(y, m - 1, d);

  let years = today.getFullYear() - birthDate.getFullYear();
  let months = today.getMonth() - birthDate.getMonth();
  let days = today.getDate() - birthDate.getDate();

  if (days < 0) {
    months--;
    days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
  }
  if (months < 0) {
    years--;
    months += 12;
  }

  yearsResult.innerText = years;
  monthsResult.innerText = months;
  daysResult.innerText = days;
}

btn.addEventListener("click", (e) => {
  e.preventDefault();
  if (valid()) {
    calculAge(dayInput.value, monthInput.value, yearInput.value);
  }
});
