function calculate() {
  // Get value from each input box
  let total =
    Number(document.getElementById("s1").value) +
    Number(document.getElementById("s2").value) +
    Number(document.getElementById("s3").value) +
    Number(document.getElementById("s4").value) +
    Number(document.getElementById("s5").value) +
    Number(document.getElementById("s6").value) +
    Number(document.getElementById("s7").value) +
    Number(document.getElementById("s8").value);

  let result = document.getElementById("result");
  result.textContent = "Total: " + total + " → ";

  if (total < 400) {
    result.textContent += "Fail";
    result.style.color = "red";
  } else if (total < 500) {
    result.textContent += "Third Division";
    result.style.color = "black";
  } else if (total < 600) {
    result.textContent += "Second Division";
    result.style.color = "black";
  } else if (total < 700) {
    result.textContent += "First Division";
    result.style.color = "blue";
  } else {
    result.textContent += "Distinction";
    result.style.color = "green";
  }
}
