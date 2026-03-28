// ========== GLOBAL HEADER (TEMPLATE 2) ==========
const header = `
<header class="w-full fixed top-0 left-0 z-50 dark:bg-[#0D0F0E] border-b border-gray-200 dark:border-gray-700">

  <nav class="navbar navbar-expand-lg navbar-main">
        <div class="container-fluid">
            <a class="navbar-brand" href="#">
                <div class="logo-icon">
                    <img src="images/colored-logo[1].png" alt="Compass Housing Society Logo" height="50" width="50">
                </div>
                <div class="brand-text">
                    <span class="brand-name">Compass Housing <br>Society</span>
                </div>
            </a>

            <div class="mobile-register-container">
                <button class="btn register-btn mobile-register-btn">
                    Register
                </button>

                <button class="navbar-toggler-custom" type="button" id="navbarToggler" aria-expanded="false"
                    aria-label="Toggle navigation">
                    <div class="toggler-icon"></div>
                </button>
            </div>

            <div class="collapse navbar-collapse" id="navbarContent">
                <ul class="navbar-nav mx-auto mb-2 mb-lg-0">
                    <li class="nav-item dropdown">
                        <a class="nav-link-main" href="#" id="homeDropdown" role="button" data-bs-toggle="dropdown"
                            aria-expanded="false">
                            Home
                            <span class="dropdown-icon"><i class="fas fa-chevron-down"></i></span>
                        </a>
                        <ul class="dropdown-menu dropdown-menu-main" aria-labelledby="homeDropdown">
                            <li><a class="dropdown-item dropdown-item-main" href="index.html">Home 1</a></li>
                            <li><a class="dropdown-item dropdown-item-main" href="home2.html">Home 2</a></li>
                         
                        </ul>
                    </li>
  <li class="nav-item">
                        <a class="nav-link-main" href="aboutus.html">About</a>
                    </li>


                    <li class="nav-item dropdown">
                      <a class="nav-link-main" href="#" id="servicesDropdown"
   role="button" data-bs-toggle="dropdown" aria-expanded="false">

                            Services
                            <span class="dropdown-icon"><i class="fas fa-chevron-down"></i></span>
                        </a>
                        <ul class="dropdown-menu dropdown-menu-main" aria-labelledby="servicesDropdown">
                            <li><a class="dropdown-item dropdown-item-main" href="services.html">Services </a></li>
                            <li><a class="dropdown-item dropdown-item-main" href="services2.html">Services 2</a></li>
                           
                        </ul>
                    </li>

                    <li class="nav-item dropdown">
                        <a class="nav-link-main" href="#" id="blogDropdown" role="button" data-bs-toggle="dropdown"
                            aria-expanded="false">
                            Blog
                            <span class="dropdown-icon"><i class="fas fa-chevron-down"></i></span>
                        </a>
                        <ul class="dropdown-menu dropdown-menu-main" aria-labelledby="blogDropdown">
                            <li><a class="dropdown-item dropdown-item-main" href="blog1.html">Blog 1</a></li>
                            <li><a class="dropdown-item dropdown-item-main" href="blog2.html">Blog 2</a></li>
                       
                        </ul>
                    </li>

                  


                    <li class="nav-item">
                        <a class="nav-link-main" href="contactus.html">Contact</a>
                    </li>

                    <li class="nav-item dropdown">
                        <a class="nav-link-main" href="#" id="pagesDropdown" role="button" data-bs-toggle="dropdown"
                            aria-expanded="false">
                            Pages
                            <span class="dropdown-icon"><i class="fas fa-chevron-down"></i></span>
                        </a>
                        <ul class="dropdown-menu dropdown-menu-main" aria-labelledby="pagesDropdown">
                            <li><a class="dropdown-item dropdown-item-main" href="404error.html">404 Error Page</a></li>
                            <li><a class="dropdown-item dropdown-item-main" href="comingsoon.html">Coming Soon Page</a></li>
                            <li><a class="dropdown-item dropdown-item-main" href="pricingpage.html">Pricing Page</a></li>
                        
                        </ul>
                    </li>
                </ul>

                <div class="navbar-right-section">
                    <div class="theme-toggle-container">
                        <button class="theme-toggle-btn" id="themeToggle">
                            <div class="theme-toggle-slider">
                                <i class="fas fa-sun theme-icon"></i>
                            </div>
                        </button>
                    </div>

                     <a href="register.html">
                    <button class=" register-btn desktop-register-btn">
                        Register
                    </button>
                </a>
                </div>
            </div>
        </div>
    </nav>
</header>
`;

document.getElementById("site-header").innerHTML = header;

// -----------------------
// THEME FIX (100% WORKING)
// -----------------------
const themeToggle = document.getElementById('themeToggle');

// Use <html> NOT body
const htmlEl = document.documentElement;

// Load saved theme
const savedTheme = localStorage.getItem('theme') || 'light';
// htmlEl.setAttribute('data-theme', savedTheme);
document.documentElement.setAttribute('data-theme', savedTheme);


// Toggle theme
themeToggle.addEventListener('click', () => {
    const currentTheme = htmlEl.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';

    // htmlEl.setAttribute('data-theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);

    localStorage.setItem('theme', newTheme);

    themeToggle.style.transform = 'scale(0.95)';
    setTimeout(() => {
        themeToggle.style.transform = '';
    }, 150);
});


// -----------------------
// REST OF YOUR NAVBAR CODE
// -----------------------
document.addEventListener('DOMContentLoaded', function () {
    const navbarToggler = document.getElementById('navbarToggler');
    const navbarContent = document.getElementById('navbarContent');
    const bsCollapse = new bootstrap.Collapse(navbarContent, { toggle: false });

    navbarToggler.addEventListener('click', function () {
        this.classList.toggle('active');
        bsCollapse.toggle();
    });

    const navLinks = document.querySelectorAll('.nav-link-main:not([data-bs-toggle="dropdown"]), .dropdown-item-main');
    navLinks.forEach(link => {
        link.addEventListener('click', function () {
            if (window.innerWidth <= 991.98) {
                bsCollapse.hide();
                navbarToggler.classList.remove('active');

                const dropdowns = document.querySelectorAll('.dropdown');
                dropdowns.forEach(dropdown => {
                    dropdown.classList.remove('show');
                    const dropdownMenu = dropdown.querySelector('.dropdown-menu');
                    if (dropdownMenu) dropdownMenu.classList.remove('show');
                });
            }
        });
    });

    const dropdownToggles = document.querySelectorAll('[data-bs-toggle="dropdown"]');
    dropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', function (e) {
            if (window.innerWidth > 991.98) return;

            e.preventDefault();
            e.stopPropagation();

            const parentDropdown = this.closest('.dropdown');
            const isOpen = parentDropdown.classList.contains('show');

            document.querySelectorAll('.dropdown').forEach(dropdown => {
                dropdown.classList.remove('show');
                const menu = dropdown.querySelector('.dropdown-menu');
                if (menu) menu.classList.remove('show');
            });

            if (!isOpen) {
                parentDropdown.classList.add('show');
                parentDropdown.querySelector('.dropdown-menu').classList.add('show');
            }
        });
    });


    document.addEventListener('click', function (event) {
        if (window.innerWidth <= 991.98) {
            const isClickInsideNavbar =
                navbarContent.contains(event.target) ||
                navbarToggler.contains(event.target) ||
                event.target.closest('.navbar-collapse') ||
                event.target.closest('.navbar-toggler-custom') ||
                event.target.closest('.mobile-register-btn');

            if (!isClickInsideNavbar && navbarContent.classList.contains('show')) {
                bsCollapse.hide();
                navbarToggler.classList.remove('active');

                document.querySelectorAll('.dropdown').forEach(dropdown => {
                    dropdown.classList.remove('show');
                    const dropdownMenu = dropdown.querySelector('.dropdown-menu');
                    if (dropdownMenu) dropdownMenu.classList.remove('show');
                });
            }
        }
    });

    window.addEventListener('scroll', function () {
        const navbar = document.querySelector('.navbar-main');
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    });

    const mainNavLinks = document.querySelectorAll('.nav-link-main:not([data-bs-toggle="dropdown"])');
    mainNavLinks.forEach(link => {
        link.addEventListener('click', function () {
            mainNavLinks.forEach(item => item.classList.remove('active'));
            this.classList.add('active');
        });
    });

    const mobileRegisterBtn = document.querySelector('.mobile-register-btn');
    const desktopRegisterBtn = document.querySelector('.desktop-register-btn');

    if (mobileRegisterBtn && desktopRegisterBtn) {
        mobileRegisterBtn.addEventListener('click', function () {
            desktopRegisterBtn.click();

            if (window.innerWidth <= 991.98 && navbarContent.classList.contains('show')) {
                bsCollapse.hide();
                navbarToggler.classList.remove('active');
            }
        });
    }


});
