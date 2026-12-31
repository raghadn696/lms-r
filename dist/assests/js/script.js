// DARK MODE

    // On page load or when changing themes, best to add inline in `head` to avoid FOUC
    if (localStorage.getItem('color-theme') === 'dark' || (!('color-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark')
    }
    // On page load or when changing themes, best to add inline in `head` to avoid FOUC
 var themeToggleDarkIcon = document.getElementById('theme-toggle-dark-icon');
var themeToggleLightIcon = document.getElementById('theme-toggle-light-icon');

// Change the icons inside the button based on previous settings
if (localStorage.getItem('color-theme') === 'dark' || (!('color-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    themeToggleLightIcon.classList.remove('hidden');
} else {
    themeToggleDarkIcon.classList.remove('hidden');
}

var themeToggleBtn = document.getElementById('theme-toggle');

themeToggleBtn.addEventListener('click', function() {

    // toggle icons inside button
    themeToggleDarkIcon.classList.toggle('hidden');
    themeToggleLightIcon.classList.toggle('hidden');

    // if set via local storage previously
    if (localStorage.getItem('color-theme')) {
        if (localStorage.getItem('color-theme') === 'light') {
            document.documentElement.classList.add('dark');
            localStorage.setItem('color-theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('color-theme', 'light');
        }

    // if NOT set via local storage previously
    } else {
        if (document.documentElement.classList.contains('dark')) {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('color-theme', 'light');
        } else {
            document.documentElement.classList.add('dark');
            localStorage.setItem('color-theme', 'dark');
        }
    }
    
});

// END DARK MODE
// start animation
ScrollReveal().reveal('.hero-info ',{
    delay:500,
    duration:800,
    origin: 'right',
    easy:'easy-in-out'
  
});
ScrollReveal().reveal('.hero-img ',{
    delay:500,
    duration:800,
    origin: 'left',
  easy:'easy-in-out'
});
ScrollReveal().reveal('.box ',{
    delay:500,
    duration:700,
    origin: 'bottom',
  easy:'easy-in-out'
});
ScrollReveal().reveal('.categories',{
    delay:500,
    duration:700,
    origin: 'top',
  easy:'easy-in-out'
});
ScrollReveal().reveal('.about-right',{
    delay:500,
    duration:700,
    origin: 'right',
  easy:'easy-in-out'
});
ScrollReveal().reveal('.about-left ',{
    delay:500,
    duration:800,
    origin: 'left',
  easy:'easy-in-out'
});
ScrollReveal().reveal('.',{
    delay:400,
    duration:700,
    origin: 'bottom',
  easy:'easy-in-out'
});
ScrollReveal().reveal('.faq-info',{
    delay:400,
    duration:700,
    origin: 'bottom',
  easy:'easy-in-out'
});
ScrollReveal().reveal('.img-faq',{
    delay:400,
    duration:700,
    origin: 'bottom',
  easy:'easy-in-out'
});
ScrollReveal().reveal('.blog',{
    delay:400,
    duration:700,
    origin: 'bottom',
  easy:'easy-in-out'
});

// start swiper
const swiper = new Swiper('.swiper', {
  // Optional parameters
  direction: 'horizontal',
  loop: true,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
  },

  // Navigation arrows
  navigation: {
    nextEl: '.btn-next',
    prevEl: '.btn-prev',
  },

  // And if we need scrollbar
  scrollbar: {
    el: '.swiper-scrollbar',
  },
  // الإعدادات الافتراضية للموبايل (أصغر من 640px)
  slidesPerView: 1,
  spaceBetween: 12,
  loop: true,

  // نقاط التوقف (Breakpoints)
  breakpoints: {
    // ابتداءً من 640px (موبايل كبير / تابلت صغير)
    640: {
      slidesPerView: 2,
      spaceBetween: 16,
    },
    // ابتداءً من 768px (تابلت)
    768: {
      slidesPerView: 3,
      spaceBetween: 20,
    },
    // ابتداءً من 1024px (لابتوب / ديسكتوب)
    1024: {
      slidesPerView: 4,
      spaceBetween: 24,
    },
  },
});
// end swiper
  