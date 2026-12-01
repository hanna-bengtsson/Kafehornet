//Kafehörnet skript

//Knappen som slår på och av stor text
const textSizeButton = document.querySelector(".text-size-button");

textSizeButton.addEventListener("click", function () {
  document.body.classList.toggle("stortext");
});
