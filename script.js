const password = document.getElementById("password");
const strengthBar = document.getElementById("strength-bar");
const strengthText = document.getElementById("strength-text");
const feedback = document.getElementById("feedback");

password.addEventListener("input", () => {
    let value = password.value;
    let score = 0;
    let messages = [];

    if (value.length >= 8) score++;
    else messages.push("At least 8 characters");

    if (/[A-Z]/.test(value)) score++;
    else messages.push("Add uppercase letter");

    if (/[a-z]/.test(value)) score++;
    else messages.push("Add lowercase letter");

    if (/[0-9]/.test(value)) score++;
    else messages.push("Include numbers");

    if (/[^A-Za-z0-9]/.test(value)) score++;
    else messages.push("Add special character");

    strengthBar.className = "";

    if (score <= 2) {
        strengthBar.classList.add("weak");
        strengthText.textContent = "Weak Password";
    } else if (score === 3 || score === 4) {
        strengthBar.classList.add("medium");
        strengthText.textContent = "Medium Password";
    } else {
        strengthBar.classList.add("strong");
        strengthText.textContent = "Strong Password";
    }

    feedback.innerHTML = "";
    messages.forEach(msg => {
        let li = document.createElement("li");
        li.textContent = msg;
        feedback.appendChild(li);
    });
});