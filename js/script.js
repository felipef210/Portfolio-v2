const btnAbreMenu = document.querySelector('.botao-hamburguer');
const btnFechaMenu = document.querySelector('.btn-fechar-menu');
const menuNav = document.querySelector('.cabecalho__nav-mobile');

AOS.init();

btnAbreMenu.addEventListener('click', () => {
    menuNav.classList.remove('menu-fechar');
    menuNav.classList.add('menu-abrir'); 
    menuNav.style.display = 'block';
});

btnFechaMenu.addEventListener('click', () => {
    menuNav.classList.remove('menu-abrir');
    menuNav.classList.add('menu-fechar');

    menuNav.addEventListener('animationend', function handler(e) {
        if (e.animationName === 'slideOut') {
            menuNav.style.display = 'none';
            menuNav.removeEventListener('animationend', handler);
        }
    });
})

const contatosLogos = document.querySelectorAll('.contatos__logo');

contatosLogos.forEach(logo => {
    const srcOriginal = logo.src;
    const srcHover = logo.getAttribute('data-hover');

    logo.addEventListener('mouseenter', () => {
        logo.src = srcHover;
    });

    logo.addEventListener('mouseleave', () => {
        logo.src = srcOriginal;
    });
});

const rodapeLogos = document.querySelectorAll('.rodape__item-imagem');

rodapeLogos.forEach(logo => {
    const srcOriginal = logo.src;
    const srcHover = logo.getAttribute('data-hover');

    logo.addEventListener('mouseenter', () => {
        logo.src = srcHover;
    });

    logo.addEventListener('mouseleave', () => {
        logo.src = srcOriginal;
    });
});

