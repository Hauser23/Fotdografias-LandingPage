window.addEventListener("scroll", myFunction);

function myFunction() {

if (window.scrollY > 100) {

document.getElementById("mainNav").style.background = "#000000dc";
          
  } else {

document.getElementById("mainNav").style.background = "transparent";
          
  }
}