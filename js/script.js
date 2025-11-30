function sendMessage() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let message = document.getElementById("message").value;
  let output = document.getElementById("form-message");

  if (name === "" || email === "" || message === "") {
    output.innerHTML = "❗ Please fill in all fields.";
    output.style.color = "red";
  } else {
    output.innerHTML = "✔ Your message has been sent!";
    output.style.color = "green";

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("message").value = "";
  }
}
