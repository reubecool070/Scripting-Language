function clock(){
  let now = new Date();
  let hour = now.getHours().toString().padStart(2, '0');
  let min = now.getMinutes().toString().padStart(2, '0');
  let sec = now.getSeconds().toString().padStart(2, '0');

  document.querySelector(".hour").innerHTML = hour;
  document.querySelector(".min").innerHTML = min;
  document.querySelector(".sec").innerHTML = sec;

  setTimeout(clock, 1000);
}

clock();