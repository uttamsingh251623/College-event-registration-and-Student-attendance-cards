const form = document.getElementById("regForm");
const message = document.getElementById("message");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const mobile = document.getElementById("mobile").value.trim();
  const event = document.getElementById("event").value;
  const yearInput = document.querySelector('input[name="year"]:checked');

  if (!name || !email || !mobile || !event || !yearInput) {
    message.textContent = "Please fill in all fields.";
    message.className = "error";
    return;
  }

  message.textContent = "Registration successful for " + name;
  message.className = "success";
  form.reset();
});
