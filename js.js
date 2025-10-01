function navOpener() {
  document.getElementById("mySidebare").style.width = "100%";
  document.body.style.overflow = "hidden";
  document.querySelector(".menu__opener").style.display = "none";
}

function navClose() {
  document.getElementById("mySidebare").style.width = "0%";
  document.body.style.overflow = "auto";
  document.querySelector(".menu__opener").style.display = "block";
}
