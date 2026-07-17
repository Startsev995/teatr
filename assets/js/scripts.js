$(document).ready(function() {

    // ========================================
    // ГЕРОЙ СЛАЙДЕР (Главная страница)
    // ========================================
    if (typeof Swiper !== 'undefined' && $('.hero-swiper').length) {
        var heroSwiper = new Swiper('.hero-swiper', {
            slidesPerView: 1,
            spaceBetween: 0,
            loop: true,
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            navigation: {
                nextEl: '.hero-next',
                prevEl: '.hero-prev',
            },
            effect: 'fade',
            fadeEffect: {
                crossFade: true
            },
            speed: 800,
        });
    }

    // ========================================
    // ПЕРЕКЛЮЧЕНИЕ ТАБОВ В БОКОВОМ МЕНЮ
    // ========================================
    $('.sidebar-link').on('click', function(e) {
        e.preventDefault();

        $('.sidebar-link').removeClass('active');
        $(this).addClass('active');

        var tabId = $(this).data('tab');

        $('.tab-content').removeClass('active');
        $('#tab-' + tabId).addClass('active');
    });

    // ========================================
    // АКТИВАЦИЯ ПЕРВОГО ТАБА ПРИ ЗАГРУЗКЕ
    // ========================================
    var activeLink = $('.sidebar-link.active');
    if (activeLink.length) {
        var tabId = activeLink.data('tab');
        $('#tab-' + tabId).addClass('active');
    } else {
        $('.sidebar-link:first').addClass('active');
        var firstTabId = $('.sidebar-link:first').data('tab');
        $('#tab-' + firstTabId).addClass('active');
    }

    // ========================================
    // ПЕРЕКЛЮЧЕНИЕ ФИЛЬТРОВ (Люди театра)
    // ========================================
    $('.filter-tab').on('click', function() {
        $('.filter-tab').removeClass('active').addClass('inactive');
        $(this).removeClass('inactive').addClass('active');

        var filter = $(this).data('filter');

        $('.people-section').removeClass('active');
        $('#section-' + filter).addClass('active');
    });

    // ========================================
    // ГАЛЕРЕЯ SWIPER (О театре/история)
    // ========================================
    if (typeof Swiper !== 'undefined' && $('.gallery-swiper').length) {
        var gallerySwiper = new Swiper('.gallery-swiper', {
            slidesPerView: 1,
            spaceBetween: 0,
            loop: false,
            navigation: {
                nextEl: '.gallery-next',
                prevEl: '.gallery-prev',
            },
            on: {
                slideChange: function() {
                    var current = this.activeIndex + 1;
                    var total = this.slides.length;
                    $('.gallery-counter').html(current + ' <span class="total">/ ' + total + '</span>');
                }
            }
        });

        var totalSlides = gallerySwiper.slides.length;
        $('.gallery-counter').html('1 <span class="total">/ ' + totalSlides + '</span>');
    }

    // ========================================
    // КАЛЕНДАРЬ SWIPER (Афиша)
    // ========================================
    if (typeof Swiper !== 'undefined' && $('.calendar-swiper').length) {
        var calendarSwiper = new Swiper('.calendar-swiper', {
            slidesPerView: 'auto',
            spaceBetween: 0,
            freeMode: true,
            navigation: {
                nextEl: '.calendar-next',
                prevEl: '.calendar-prev',
            },
            breakpoints: {
                320: {
                    slidesPerView: 'auto',
                    spaceBetween: 0,
                }
            }
        });
    }

    // ========================================
    // КЛИК ПО ДНЮ КАЛЕНДАРЯ
    // ========================================
    $('.calendar-day').on('click', function() {
        $('.calendar-day').removeClass('active');
        $(this).addClass('active');
    });

    // ========================================
    // РАСКРЫТИЕ FAQ (Зрителям/Вопросы и ответы)
    // ========================================
    window.toggleFaq = function(element) {
        var parent = $(element).closest('.faq-item');
        var isOpen = parent.hasClass('open');

        if (!isOpen) {
            parent.addClass('open');
            parent.find('.faq-toggle').text('−');
        } else {
            parent.removeClass('open');
            parent.find('.faq-toggle').text('+');
        }
    };

    // ========================================
    // ПЕРЕКЛЮЧЕНИЕ ЯЗЫКА
    // ========================================
    $('.lang-switch').on('click', function(e) {
        e.preventDefault();
        alert('Переключение языка');
    });

    // ========================================
    // ПОИСК
    // ========================================
    $('.icon-search').on('click', function() {
        alert('Открыть поиск');
    });

    // ========================================
    // СМЕНА ВИДА
    // ========================================
    $('.icon-view').on('click', function() {
        alert('Сменить вид');
    });

});