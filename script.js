const form = document.getElementById("textForm");
const textInput = document.getElementById("userText");
const fontSizeInput = document.getElementById("fontSize");
const fontFamilyInput = document.getElementById("fontFamily");
const textColorInput = document.getElementById("textColor");
const backgroundColorInput = document.getElementById("backgroundColor");
const preview = document.getElementById("preview");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  // textContent displays user input as text instead of interpreting it as HTML.
  preview.textContent = textInput.value.trim() || "Your preview will appear here.";
  preview.style.fontSize = `${fontSizeInput.value}px`;
  preview.style.fontFamily = fontFamilyInput.value;
  preview.style.color = textColorInput.value;
  preview.style.backgroundColor = backgroundColorInput.value;
});
