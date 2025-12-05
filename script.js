document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.createElement('button');
  hamburger.className = 'hamburger';
  hamburger.innerHTML = `
    <span></span>
    <span></span>
    <span></span>
  `;
  const headerMenu = document.querySelector('.header__menu');
  const headerNav = document.querySelector('.header__nav');
  
  headerNav.appendChild(hamburger);
  
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    headerMenu.classList.toggle('active');
    document.body.classList.toggle('menu-open');
  });
  
  headerMenu.querySelectorAll('.header__link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      headerMenu.classList.remove('active');
      document.body.classList.remove('menu-open');
    });
  });
  
  document.addEventListener('click', (e) => {
    if (!headerMenu.contains(e.target) && !hamburger.contains(e.target)) {
      hamburger.classList.remove('active');
      headerMenu.classList.remove('active');
      document.body.classList.remove('menu-open');
    }
  });
  
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      hamburger.classList.remove('active');
      headerMenu.classList.remove('active');
      document.body.classList.remove('menu-open');
    }
  });
  
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = targetElement.offsetTop - headerHeight - 20;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
});