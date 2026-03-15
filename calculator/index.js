const buttonEl = document.querySelectorAll("button");
const inputEl = document.getElementById("result");

for (let i = 0; i < buttonEl.length; i++) {

    buttonEl[i].addEventListener("click", () => {
        const buttonValue = buttonEl[i].textContent;

        if (buttonValue === "C") {
            clearall();
        }
        else if (buttonValue === "=") {
            resultall();
        }
        else {
            appendValue(buttonValue);
        }

    });

}

function clearall() {
    inputEl.value = ""

}
function resultall() {
    inputEl.value = eval(inputEl.value)
}
function appendValue(buttonValue) {
    inputEl.value += buttonValue
}

