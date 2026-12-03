//Kafehörnet skript

//Knappen som slår på och av stor text
const textSizeButton = document.querySelector(".text-size-button");
if (textSizeButton) {
  textSizeButton.addEventListener("click", function () {
    document.body.classList.toggle("stortext");

    if (document.body.classList.contains("stortext")) {
      textSizeButton.textContent = "Liten text";
    } else {
      textSizeButton.textContent = "Stor text";
    }
  });
}

//Anmälan: kontrollera fälten innan anmälan skickas
const form = document.querySelector("#signup-form");
if (form) {
  const nameInput = document.querySelector("#name");
  const emailInput = document.querySelector("#email");
  const countInput = document.querySelector("#count");
  const dateInput = document.querySelector("#date");
  const timeInput = document.querySelector("#time");
  const nameError = document.querySelector("#name-error");
  const countError = document.querySelector("#count-error");
  const emailError = document.querySelector("#email-error");
  const dateError = document.querySelector("#date-error");
  const timeError = document.querySelector("#time-error");
  const confirmation = document.querySelector("#confirmation");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    let allOk = true;
    if (nameInput.value.trim() === "") {
      nameError.classList.remove("hidden");
      allOk = false;
    } else {
      nameError.classList.add("hidden");
    }

    if (emailInput.value.includes("@")) {
      emailError.classList.add("hidden");
    } else {
      emailError.classList.remove("hidden");
      allOk = false;
    }

    const count = Number(countInput.value);

    if (count >= 1 && count <= 8) {
      countError.classList.add("hidden");
    } else {
      countError.classList.remove("hidden");
      allOk = false;
    }

    if (dateInput.value === "") {
      dateError.classList.remove("hidden");
      allOk = false;
    } else {
      dateError.classList.add("hidden");
    }

    if (timeInput.value === "") {
      timeError.classList.remove("hidden");
      allOk = false;
    } else {
      timeError.classList.add("hidden");
    }

    if (allOk) {
      confirmation.textContent =
        "Tack " +
        nameInput.value.trim() +
        "! Du har bokat bord hos oss. Vi mejlar bekräftelse till " +
        emailInput.value +
        ".";
      confirmation.classList.remove("hidden");
    } else {
      confirmation.classList.add("hidden");
    }
  });
}
