function validateForm() {
  let valid = true;

  // Name
  const name = document.getElementById("name").value.trim();
  if (!name || /\d/.test(name)) {
    document.getElementById("nameErr").textContent = "Name must not be empty or contain numbers.";
    valid = false;
  } else {
    document.getElementById("nameErr").textContent = "";
  }

  // Address
  const address = document.getElementById("address").value.trim();
  if (!address) {
    document.getElementById("addressErr").textContent = "Address must not be empty.";
    valid = false;
  } else {
    document.getElementById("addressErr").textContent = "";
  }

  // Username
  const username = document.getElementById("username").value.trim();
  if (!username || /[^a-zA-Z0-9_]/.test(username) || /\s/.test(username)) {
    document.getElementById("usernameErr").textContent = "Username must not be empty and only use letters, digits, and underscore.";
    valid = false;
  } else {
    document.getElementById("usernameErr").textContent = "";
  }

  // Email
  const email = document.getElementById("email").value.trim();
  if (!email || !email.includes("@")) {
    document.getElementById("emailErr").textContent = "Email must include '@' and not be empty.";
    valid = false;
  } else {
    document.getElementById("emailErr").textContent = "";
  }

  // Password
  const password = document.getElementById("password").value;
  const passRegex = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_]).{8,}$/;
  if (!passRegex.test(password)) {
    document.getElementById("passwordErr").textContent = "Password must be 8+ chars with digit, upper, lower, and special char.";
    valid = false;
  } else {
    document.getElementById("passwordErr").textContent = "";
  }

  // Phone
  const phone = document.getElementById("phone").value.trim();
  if (!/^(98|97|96)\d{8}$/.test(phone)) {
    document.getElementById("phoneErr").textContent = "Phone must start with 98/97/96 and be 10 digits.";
    valid = false;
  } else {
    document.getElementById("phoneErr").textContent = "";
  }

  // Gender
  const gender = document.querySelector('input[name="gender"]:checked');
  if (!gender) {
    document.getElementById("genderErr").textContent = "Please select a gender.";
    valid = false;
  } else {
    document.getElementById("genderErr").textContent = "";
  }

  // Course
  const course = document.getElementById("course").value;
  if (!course) {
    document.getElementById("courseErr").textContent = "Please select a course.";
    valid = false;
  } else {
    document.getElementById("courseErr").textContent = "";
  }

  return valid;
}