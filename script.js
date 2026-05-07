var email = document.getElementById("email");
var password = document.getElementById("password");
var confirmPassword = document.getElementById("name");
var submitButton = document.getElementById("submit");
function validateEmail() {
    let emailValue = email.value;
    let regex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    return  regex.test(emailValue);
}
function validatePassword() {
  let passwordValue = password.value;
  let regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  return regex.test(passwordValue);
}
function validatename() {
  let namevalue = name.value;
  let regex = /^[a-zA-Z]+$/;
  return regex.test(namevalue);
}
document.addEventListener("DOMContentLoaded", function () {

    var submitButton = document.getElementById("submit");

    if (!submitButton) return;

    submitButton.addEventListener("click", function (event) {
        event.preventDefault();

        if (!validateEmail() || !validatePassword()) return;

        window.location.href = "success.html";
    });

});


submitButton.addEventListener("click", function(event) { 
    event.preventDefault();
    if (!validateEmail()) {
        alert("Please enter a valid Gmail address.");
        return;
    }   
    if (!validatePassword()) {
        alert("Password must be at least 8 characters long and include at least one uppercase letter, one lowercase letter, one number, and one special character.");
        return;
    } 
    if (!validatename()) {
        alert("Name must contain only letters.");
        return;
    } 
    let emailValue = email.value;
    localStorage.setItem("email", emailValue);
    let id = Math.floor(Math.random() * 1000000000000);
    localStorage.setItem("id", id);
    window.location.href = "success.html";
});