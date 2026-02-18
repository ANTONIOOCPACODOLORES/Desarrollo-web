
    const menuToggle = document.querySelector('.menu-toggle');
    const navMobile = document.querySelector('.nav-mobile');

    menuToggle.addEventListener('click', () => {
      navMobile.classList.toggle('active');
      menuToggle.classList.toggle('active');
    });

    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMobile.classList.remove('active');
        menuToggle.classList.remove('active');
      });
    });

    function verProducto(id) {
      window.location.href = `producto.html?id=${id}`;
    }
  