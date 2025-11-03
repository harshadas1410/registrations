const scriptURL = "https://script.google.com/macros/s/AKfycbz3Y1P-YDAwQXKm8pZMXWSAo_8tkNq2bRmWwXTyhxlH8_Ph10qMZhFYvn8-Q-JRLFzU/exec";
const form = document.getElementById("registrationForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());

  fetch(scriptURL, {
    method: "POST",
    body: JSON.stringify(data),
    headers: { "Content-Type": "application/json" }
  })
  .then(response => response.text())
  .then(() => {
    document.getElementById("result").innerHTML = "🎉 Registration Successful!";
    form.reset();
  })
  .catch(error => {
    document.getElementById("result").innerHTML = "❌ Something went wrong. Please try again.";
    console.error("Error!", error.message);
  });
});
