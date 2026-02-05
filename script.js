// Мобильное меню
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        hamburger.innerHTML = navLinks.classList.contains('active') ? '✕' : '☰';
    });

    // Закрытие меню при клике на ссылку
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.innerHTML = '☰';
        });
    });

    // Плавная прокрутка
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            if (this.getAttribute('href') === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Анимация карточек при скролле
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Наблюдаем за карточками
    document.querySelectorAll('.card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s, transform 0.5s';
        observer.observe(card);
    });

    // Анимация галереи
    document.querySelectorAll('.gallery-item').forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'scale(0.9)';
        item.style.transition = 'opacity 0.5s, transform 0.5s';
        observer.observe(item);
    });
});

// Функция для загрузки галереи
function loadGallery() {
    const galleryItems = [
        {
            id: 1,
            title: "Марсоход Perseverance",
            description: "Исследование поверхности Марса",
            category: "mars"
        },
        {
            id: 2,
            title: "Международная космическая станция",
            description: "Орбитальная лаборатория",
            category: "iss"
        },
        {
            id: 3,
            title: "Туманность Ориона",
            description: "Облако газа и пыли",
            category: "nebula"
        },
        {
            id: 4,
            title: "Запуск ракеты Falcon 9",
            description: "Коммерческий запуск SpaceX",
            category: "launch"
        },
        {
            id: 5,
            title: "Космический телескоп Джеймс Уэбб",
            description: "Новейшая космическая обсерватория",
            category: "telescope"
        },
        {
            id: 6,
            title: "Планета Юпитер",
            description: "Крупнейшая планета Солнечной системы",
            category: "planets"
        }
    ];

    const galleryGrid = document.querySelector('.gallery-grid');
    if (galleryGrid) {
        galleryGrid.innerHTML = galleryItems.map(item => `
            <div class="gallery-item">
                <img src="https://source.unsplash.com/600x400/?space,${item.category}" 
                     alt="${item.title}"
                     loading="lazy">
                <div class="gallery-info">
                    <h4>${item.title}</h4>
                    <p>${item.description}</p>
                </div>
            </div>
        `).join('');
    }
}

// Функция для фильтрации галереи
function filterGallery(category) {
    const items = document.querySelectorAll('.gallery-item');
    items.forEach(item => {
        if (category === 'all' || item.querySelector('img').src.includes(category)) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}

// Загрузка галереи при открытии страницы
if (window.location.pathname.includes('gallery')) {
    window.addEventListener('load', loadGallery);
}