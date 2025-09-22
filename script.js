// =============================
// Sélection des éléments
// =============================
const dobInput = document.getElementById("dob");
const calcBtn = document.getElementById("calcBtn");
const resetBtn = document.getElementById("resetBtn");
const errorEl = document.getElementById("error");
const yearsEl = document.getElementById("years");
const monthsEl = document.getElementById("months");
const daysEl = document.getElementById("days");
const summaryEl = document.getElementById("summary");
const resultBox = document.getElementById("result");

// =============================
// Bloquer les dates futures
// =============================
dobInput.max = new Date().toISOString().split("T")[0];

// =============================
// Fonction principale : calculer l'âge
// =============================
function calculateAge() {
  const dobValue = dobInput.value;

  if (!dobValue) {
    errorEl.textContent = "⚠️ Please enter your date of birth.";
    return;
  }

  const dob = new Date(dobValue);
  const today = new Date();

  if (dob > today) {
    errorEl.textContent = "⚠️ Birth date cannot be in the future!";
    return;
  }

  errorEl.textContent = "";

  // --- Calcul années, mois, jours ---
  let years = today.getFullYear() - dob.getFullYear();
  let months = today.getMonth() - dob.getMonth();
  let days = today.getDate() - dob.getDate();

  if (days < 0) {
    months--;
    const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
    days += prevMonth.getDate();
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  // --- Affichage ---
  yearsEl.textContent = years;
  monthsEl.textContent = months;
  daysEl.textContent = days;

  summaryEl.textContent = `You are ${years} years, ${months} months and ${days} days old. 🎉`;

  // --- Animation sur le résultat ---
  resultBox.classList.remove("show"); // réinitialise
  void resultBox.offsetWidth; // astuce pour relancer l’animation
  resultBox.classList.add("show");
}

// =============================
// Événements
// =============================

// Bouton "Calculate Age"
calcBtn.addEventListener("click", calculateAge);

// Appuyer sur "Enter" dans le champ de date
dobInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    e.preventDefault();
    calculateAge();
  }
});

// Bouton "Reset"
resetBtn.addEventListener("click", () => {
  yearsEl.textContent = "--";
  monthsEl.textContent = "--";
  daysEl.textContent = "--";
  summaryEl.textContent = "";
  errorEl.textContent = "";
  resultBox.classList.remove("show");
});
