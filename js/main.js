function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i <= Math.floor(Math.sqrt(n)); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

function factorial(n) {
  if (n < 0) return null;
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  return result;
}

let input = +prompt("یک عدد وارد کنید:");
let num = +input;

if (isNaN(num)) {
  document.write('<h1 class="error">لطفاً یک عدد معتبر وارد کنید!</h1>');
} else {
  if (isPrime(num)) {
    document.write('<h1 class="prime">' + num + " عدد اول است" + "</h1>");
  } else {
    document.write('<h1 class="not-prime">' + num + " عدد اول نیست" + "</h1>");
  }

  let fact = factorial(num);
  if (fact !== null) {
    document.write(
      '<h1 class="factorial">' +
        "فاکتوریل " +
        num +
        " برابر است با " +
        fact +
        "</h1>"
    );
  } else {
    document.write('<h1 class="error">فاکتوریل عدد منفی تعریف نشده است.</h1>');
  }
}
