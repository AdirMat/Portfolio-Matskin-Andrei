const eyeOpen = `
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
      <circle cx="12" cy="12" r="3"></circle>
    </svg>`;

const eyeOff = `
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"></path>
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"></path>
      <line x1="1" y1="1" x2="23" y2="23"></line>
    </svg>`;

document.querySelectorAll(".toggle-password").forEach((button) => {
  button.addEventListener("click", () => {
    const input = button.previousElementSibling;
    const isHidden = input.type === "password";

    input.type = isHidden ? "text" : "password";
    button.innerHTML = isHidden ? eyeOff : eyeOpen;
    button.setAttribute(
      "aria-label",
      isHidden ? "Hide password" : "Show password",
    );
    button.setAttribute("title", isHidden ? "Hide password" : "Show password");
  });
});

const switchToRegisterBtn = document.getElementById("switch-to-register");
const switchToSigninBtn = document.getElementById("switch-to-signin");
const signinCard = document.getElementById("signin-card");
const registerCard = document.getElementById("register-card");

if (switchToRegisterBtn && switchToSigninBtn && signinCard && registerCard) {
  switchToRegisterBtn.addEventListener("click", () => {
    signinCard.classList.add("hidden");
    registerCard.classList.remove("hidden");
  });

  switchToSigninBtn.addEventListener("click", () => {
    registerCard.classList.add("hidden");
    signinCard.classList.remove("hidden");
  });
}

document.querySelectorAll(".auth-form").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault(); // не даём браузеру отправлять POST на '#'
    window.location.href = "unavailable.html"; // открываем заглушку
  });
});
