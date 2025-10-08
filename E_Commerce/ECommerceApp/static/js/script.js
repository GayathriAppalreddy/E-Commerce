let index = 0;
function showSlides() {
  let slides = document.querySelectorAll(".carousel img");
  slides.forEach(slide => slide.style.display = "none");
  index++;
  if (index > slides.length) index = 1;
  slides[index - 1].style.display = "block";
  setTimeout(showSlides, 3000);
}
if (document.querySelector(".carousel")) {
  showSlides();
}

function openLogin() {
  document.getElementById("loginModal").style.display = "flex";
}
function closeLogin() {
  document.getElementById("loginModal").style.display = "none";
}

function loginUser(event) {
  event.preventDefault();
  document.getElementById("loginModal").style.display = "none";
  document.getElementById("loginBtn").style.display = "none";
  document.getElementById("logoutBtn").style.display = "inline";
  alert("Login Successful!");
}
function logoutUser() {
  document.getElementById("loginBtn").style.display = "inline";
  document.getElementById("logoutBtn").style.display = "none";
  alert("Logged Out!");
}
