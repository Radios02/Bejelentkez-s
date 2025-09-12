// Elemezendő elemek
const loginTab = document.getElementById("loginTab");
const registerTab = document.getElementById("registerTab");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const loginError = document.getElementById("loginError");
const registerError = document.getElementById("registerError");

// Modal elemek
const modal = document.getElementById("modal");
const modalMessage = document.getElementById("modalMessage");
const modalOk = document.getElementById("modalOk");

// Tabok közti váltás
loginTab.addEventListener("click", () => {
  loginTab.classList.add("active");
  registerTab.classList.remove("active");
  loginForm.classList.add("active");
  registerForm.classList.remove("active");
  loginError.textContent = "";
  registerError.textContent = "";
});

registerTab.addEventListener("click", () => {
  registerTab.classList.add("active");
  loginTab.classList.remove("active");
  registerForm.classList.add("active");
  loginForm.classList.remove("active");
  registerError.textContent = "";
  loginError.textContent = "";
});

// Email ellenőrző regex
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// Modal megnyitása
function showModal(message, form, switchToLogin = false) {
  modalMessage.textContent = message;
  modal.style.display = "block";

  // OK gomb esemény
  modalOk.onclick = () => {
    modal.style.display = "none";
    // ürítjük az űrlapot
    form.reset();
    // ha regisztráció után vissza akarunk menni login fülre:
    if (switchToLogin) {
      loginTab.click();
    }
  };
}

// Bejelentkezés ellenőrzés
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  loginError.textContent = "";

  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  if (!validateEmail(email)) {
    loginError.textContent = "Hibás email formátum!";
    return;
  }

  if (password.length < 4) {
    loginError.textContent = "A jelszó túl rövid!";
    return;
  }

  showModal("Sikeres bejelentkezés!", loginForm);
});

// Regisztráció ellenőrzés
registerForm.addEventListener("submit", (e) => {
  e.preventDefault();
  registerError.textContent = "";

  const email = document.getElementById("registerEmail").value.trim();
  const password = document.getElementById("registerPassword").value.trim();
  const password2 = document.getElementById("registerPassword2").value.trim();

  if (!validateEmail(email)) {
    registerError.textContent = "Hibás email formátum!";
    return;
  }

  if (password.length < 4) {
    registerError.textContent = "A jelszó túl rövid!";
    return;
  }

  if (password !== password2) {
    registerError.textContent = "A két jelszó nem egyezik!";
    return;
  }

  // sikeres regisztráció után visszaváltunk login fülre
  showModal("Sikeres regisztráció!", registerForm, true);
});
