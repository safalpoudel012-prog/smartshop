// MOBILE MENU TOGGLE
function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("active");
}


// FAQ TOGGLE (SHOW / HIDE ANSWERS)
function toggleFAQ(id) {
  let element = document.getElementById(id);
  element.classList.toggle("hidden");
}


// FORM VALIDATION
function validateForm() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let message = document.getElementById("message").value;

  if (name === "" || email === "" || message === "") {
    alert("Please fill all fields!");
    return false;
  }

  alert("Form submitted successfully!");
  return true;
}


// MODAL OPEN
function openModal(title, price) {
  document.getElementById("modalTitle").innerText = title;
  document.getElementById("modalPrice").innerText = price;
  document.getElementById("modal").classList.remove("hidden");
}


// MODAL CLOSE
function closeModal() {
  document.getElementById("modal").classList.add("hidden");
}