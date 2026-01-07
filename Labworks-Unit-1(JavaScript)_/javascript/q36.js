function setCookie() {
  const key = document.getElementById("keyInput").value;
  const value = document.getElementById("valueInput").value;
  if (key && value) {
    document.cookie = `${encodeURIComponent(key)}=${encodeURIComponent(value)}; path=/`;
    alert("Cookie set!");

    // Clear the input fields
    keyInput.value = "";
    valueInput.value = "";
  }
}

function readCookie() {
  const key = document.getElementById("readKey").value;
  const cookies = document.cookie.split("; ");
  let found = "Not found";
  for (let c of cookies) {
    const [k, v] = c.split("=");
    if (decodeURIComponent(k) === key) {
      found = decodeURIComponent(v);
      break;
    }
  }
  document.getElementById("readResult").textContent = found;
}

function showCookies() {
  const tbody = document.querySelector("#cookieTable tbody");
  tbody.innerHTML = "";
  const cookies = document.cookie.split("; ");
  for (let c of cookies) {
    const [k, v] = c.split("=");
    const row = `<tr><td>${decodeURIComponent(k)}</td><td>${decodeURIComponent(v)}</td></tr>`;
    tbody.innerHTML += row;
  }
}

function deleteCookie() {
  const key = document.getElementById("deleteKey").value;
  document.cookie = `${encodeURIComponent(key)}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/`;
  alert("Cookie deleted!");
}

function deleteAllCookies() {
  const cookies = document.cookie.split("; ");
  for (let c of cookies) {
    const [k] = c.split("=");
    document.cookie = `${k}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/`;
  }
  alert("All cookies deleted!");
}