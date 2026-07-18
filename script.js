let button = document.querySelectorAll("button");
let input = document.getElementById("inputArea");
function updateFontSize() {
  let len = input.value.length;
  if (len <= 10) {
    input.style.fontSize = "40px";
  } else if (len <= 15) {
    input.style.fontSize = "30px";
  } else if (len <= 20) {
    input.style.fontSize = "20px";
  } else {
    input.style.fontSize = "15px";
  }
}
let str = "";
const operators = ["+", "-", "*", "/", "%"];
button.forEach((btn) => {
  btn.addEventListener("click", () => {
    if(btn.innerText == "AC") {
      input.value = "";
      str = "";
      updateFontSize();
    }else if(btn.innerText == "=") {
      if(str === "") {
        return;
      }
      try{
        str = eval(str).toString();
        input.value = str;
      } catch {
        input.value = "ERROR";
        str = "";
      }
      updateFontSize();
    }else if(btn.innerText == "DEL") {
      str = str.slice(0, -1);
      input.value = str;
      updateFontSize();
    }else{
      const last_item = str[str.length - 1];
      if (operators.includes(last_item) && operators.includes(btn.innerText)) {
        // add nothing
      } else if (last_item === "." && btn.innerText === ".") {
        // add nothing
      } else {
        str += btn.innerText;
        input.value = str;
        updateFontSize();
      }
    }
  });
});
