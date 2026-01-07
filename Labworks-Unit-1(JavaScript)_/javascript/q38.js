function changeBodyBg() {
  document.body.style.backgroundColor = "#d0e6ff";
}

function changeParaBg() {
  document.getElementById("myPara").style.backgroundColor = "#ffe6cc";
}

function hidePara() {
  document.getElementById("myPara").style.display = "none";
}

function showPara() {
  document.getElementById("myPara").style.display = "block";
}

function increaseFont() {
  const para = document.getElementById("myPara");
  const currentPx = parseFloat(getComputedStyle(para).fontSize);
  const currentPt = currentPx / 1.333;
  const nextPt = currentPt + 2;
  para.style.fontSize = nextPt + "pt";
}

function decreaseFont() {
  const para = document.getElementById("myPara");
  const currentPx = parseFloat(getComputedStyle(para).fontSize);
  const currentPt = currentPx / 1.333;
  const nextPt = Math.max(currentPt - 2, 8);
  para.style.fontSize = nextPt + "pt";
}


function resetFont() {
  document.getElementById("myPara").style.fontSize = "12pt";
}

function changeTextColor() {
  document.getElementById("myPara").style.color = "#cc0000";
}