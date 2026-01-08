// Function to toggle class on hamburger menu click
function toggleMenu() {
    var navLeft = document.querySelector('.nav-left');
    navLeft.classList.toggle('active');
  }
  
  // Add event listener to hamburger menu icon
  document.getElementById('hamburger-menu').addEventListener('click', function(event) {
    event.preventDefault();
    toggleMenu();
  });
  
  // Function to handle window resize
  function handleResize() {
    var windowWidth = window.innerWidth;
  
    // Check if window width is less than or equal to 768px
    if (windowWidth <= 768) {
      // Add event listener to close menu when clicking outside of it
      document.addEventListener('click', function(event) {
        var navLeft = document.querySelector('.nav-left');
        if (!navLeft.contains(event.target) && !document.getElementById('hamburger-menu').contains(event.target)) {
          navLeft.classList.remove('active');
        }
      });
    } else {
      // Remove event listener and reset nav-left class
      document.removeEventListener('click', function(event) {
        var navLeft = document.querySelector('.nav-left');
        if (!navLeft.contains(event.target) && !document.getElementById('hamburger-menu').contains(event.target)) {
          navLeft.classList.remove('active');
        }
      });
      var navLeft = document.querySelector('.nav-left');
      navLeft.classList.remove('active');
    }
  }
  
  // Add event listener for window resize
  window.addEventListener('resize', handleResize);
  
  // Initial call to handleResize to apply changes on page load
  handleResize();
  

// Event listener untuk masuk ke area kelas inbox
document.querySelector('.inbox').addEventListener('mouseenter', function() {
  startTextAnimation(); // Memulai animasi saat masuk ke area kelas inbox
});

// Fungsi untuk memulai animasi teks
function startTextAnimation() {
  var text = document.getElementById('text');
  var newDom = '';
  var animationDelay = 6;

  if (text) { // Memastikan elemen dengan ID 'text' ada
    for(let i = 0; i < text.innerText.length; i++) {
        newDom += '<span class="char">' + (text.innerText[i] == ' ' ? '&nbsp;' : text.innerText[i])+ '</span>';
    }

    text.innerHTML = newDom;
    var length = text.children.length;

    for(let i = 0; i < length; i++) {
        text.children[i].style['animation-delay'] = animationDelay * i + 'ms';
    }
  }
}

