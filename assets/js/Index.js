document.addEventListener("DOMContentLoaded", function() {
       
   var url = "https://getform.io/thank-you?id=16f1dab7-4c4b-4d3e-bfdc-3e9ffc0c252d";


// Función para obtener el dominio principal de una URL
function obtenerDominio(url) {
  return new URL(url).hostname;
}

// Función para resetear el formulario
function resetearFormulario() {
  var paginaReferencia = document.referrer;
  var dominioVerificar = "getform.io";

  var dominioReferencia = obtenerDominio(paginaReferencia);

  if (dominioReferencia == dominioVerificar) {
    // Resetear el formulario si el usuario viene del dominio especificado
     document.getElementById('name-contact').value = "";
     document.getElementById('name-email').value = "";
     document.getElementById('name-message').value = "";
  } 
}     
        
   var swiper = new Swiper('.swiper-price', {
    spaceBetween: 20,
    slidesPerView: 3,           
       
    breakpoints: {
    0:{
      slidesPerView: 1
    },
    // when window width is >= 640px
    480:{
      slidesPerView: 2
    },
    // when window width is >= 480px
    780: {
      slidesPerView: 2
    },
    900:{
      slidesPerView: 3
    }
    } ,    
  pagination: { 
           el: '.swiper-pagination', clickable: true }    
    });
});

(function() {
  "use strict"; // Start of use strict

  var mainNav = document.querySelector('#mainNav');

  if (mainNav) {

    var navbarCollapse = mainNav.querySelector('.navbar-collapse');
    
    if (navbarCollapse) {

      var collapse = new bootstrap.Collapse(navbarCollapse, {
        toggle: false
      });
      
      var navbarItems = navbarCollapse.querySelectorAll('a');
      
      // Closes responsive menu when a scroll trigger link is clicked
      for (var item of navbarItems) {
        item.addEventListener('click', function (event) {
          collapse.hide();
        });
      }
    }

    // Collapse Navbar
    var collapseNavbar = function() {

      var scrollTop = (window.pageYOffset !== undefined) ? window.pageYOffset : (document.documentElement || document.body.parentNode || document.body).scrollTop;

      if (scrollTop > 100) {
        mainNav.classList.add("navbar-shrink");
      } else {
        mainNav.classList.remove("navbar-shrink");
      }
    };
    // Collapse now if page is not at top
    collapseNavbar();
    // Collapse the navbar when page is scrolled
    document.addEventListener("scroll", collapseNavbar);
  }

})(); // End of use strict


let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('.nav-link');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');
        if(top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('.nav-link[href*=' + id + ']').classList.add('active');
            });
        };
    });
};


// Obtener la URL completa de la página actual
var paginaReferencia = "https://getform.io/thank-you?id=16f1dab7-4c4b-4d3e-bfdc-3e9ffc0c252d";

// Obtener el nombre de la página sin la extensión ni la ruta
var nombrePagina = paginaReferencia.split('/').pop().split('.')[0];

// Palabra a buscar en el nombre de la página
var palabraBuscada = 'getform';

// Verificar si el nombre de la página contiene la palabra buscada
if (nombrePagina.includes(palabraBuscada)) {
}


else{
  document.getElementById('name-contact').value = "";
  document.getElementById('name-email').value = "";
  document.getElementById('name-message').value = "";
} 

