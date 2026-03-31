function leapYearChecker(year) {
  if (year % 400 === 0) return true;
  if (year % 100 === 0) return false;
  if (year % 4 === 0) return true;
  return false;
}

function ticketPricing(age) {
  if (age <= 12) return 10;
  else if (age >= 13 && age <= 17) return 15;
  return 20;
}

function weatherClothingAdviser(tempC, raining) {
  let base;
  if (tempC <= 0) base = "Heavy coat, hat, gloves";
  else if (tempC <= 12) base = "Jacket or hoodie";
  else if (tempC <= 20) base = "Light jacket or sweater";
  else base = "T-shirt/shorts";

  return raining
    ? `${base}, plus waterproof jacket or umbrella`
    : base;
}

function fibRecursive(n) {
  if (n < 0) throw new Error("n must be non-negative");
  if (n === 0) return 0;
  if (n === 1) return 1;
  return fibRecursive(n - 1) + fibRecursive(n - 2);
}

function palindromeChecker(text) {
  const cleaned = text
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

  function recur(s) {
    if (s.length <= 1) return true;
    if (s[0] !== s[s.length - 1]) return false;
    return recur(s.slice(1, -1));
  }

  return recur(cleaned);
}

function powerRecursive(base, exp) {
  if (exp === 0) return 1;
  if (exp < 0) return 1 / powerRecursive(base, -exp);
  return base * powerRecursive(base, exp - 1);
}

// event listeners
const el = id => document.getElementById(id);

el("checkLeapBtn").addEventListener("click", () => {
  const year = Number(el("yearInput").value);
  const result = leapYearChecker(year);
  el("leapOutput").textContent = `${year} is ${result ? "a leap year" : "not a leap year"}`;
});

el("ticketBtn").addEventListener("click", () => {
  const age = Number(el("ageInput").value);
  const price = ticketPricing(age);
  el("ticketOutput").textContent = `Price: $${price}`;
});

el("weatherBtn").addEventListener("click", () => {
  const temp = Number(el("tempInput").value);
  const raining = el("rainCheckbox").checked;
  el("weatherOutput").textContent = weatherClothingAdviser(temp, raining);
});

el("fibBtn").addEventListener("click", () => {
  const n = Number(el("fibInput").value);
  const result = fibRecursive(n);
  el("fibOutput").textContent = `Fibonacci(${n}) = ${result}`;
});

el("palindromeBtn").addEventListener("click", () => {
  const text = el("palindromeInput").value;
  const result = palindromeChecker(text);
  el("palindromeOutput").textContent = result ? "Palindrome" : "Not a palindrome";
});

el("powerBtn").addEventListener("click", () => {
  const base = Number(el("baseInput").value);
  const exp = Number(el("expInput").value);
  const result = powerRecursive(base, exp);
  el("powerOutput").textContent = `${base} ^ ${exp} = ${result}`;
});
