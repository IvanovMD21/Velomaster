// Плавная прокрутка по якорным ссылкам
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // Закрытие мобильного меню после клика
            const navMenu = document.querySelector('.nav-menu');
            const hamburger = document.querySelector('.hamburger');
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            }
        }
    });
});

// Мобильное меню
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Валидация формы
const feedbackForm = document.getElementById('feedback-form');
const successModal = document.getElementById('success-modal');
const closeModal = document.querySelector('.close-modal');

feedbackForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Простая валидация
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    
    if (name.trim() === '') {
        showError('Пожалуйста, введите ваше имя');
        return;
    }
    
    if (phone.trim() === '') {
        showError('Пожалуйста, введите ваш телефон');
        return;
    }
    
    // Если все поля заполнены, показываем модальное окно
    successModal.style.display = 'flex';
    
    // Очищаем форму
    feedbackForm.reset();
});

// Функция показа ошибки
function showError(message) {
    // Создаем элемент для отображения ошибки
    let errorElement = document.querySelector('.form-error');
    if (!errorElement) {
        errorElement = document.createElement('div');
        errorElement.className = 'form-error';
        errorElement.style.color = '#ef4444';
        errorElement.style.marginBottom = '15px';
        errorElement.style.padding = '10px';
        errorElement.style.backgroundColor = 'rgba(239, 68, 68, 0.1)';
        errorElement.style.borderRadius = '4px';
        feedbackForm.prepend(errorElement);
    }
    
    errorElement.textContent = message;
    
    // Автоматическое скрытие ошибки через 5 секунд
    setTimeout(() => {
        errorElement.remove();
    }, 5000);
}

// Закрытие модального окна
closeModal.addEventListener('click', () => {
    successModal.style.display = 'none';
});

// Закрытие модального окна при клике вне его
window.addEventListener('click', (e) => {
    if (e.target === successModal) {
        successModal.style.display = 'none';
    }
});

// Фиксированная шапка при скролле
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.2)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// Анимация появления элементов при скролле
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, observerOptions);

// Наблюдаем за элементами для анимации
document.addEventListener('DOMContentLoaded', () => {
    const elementsToAnimate = document.querySelectorAll('.service-card, .about-content, .gallery-item, .contact-form, .contact-info');
    elementsToAnimate.forEach(el => {
        observer.observe(el);
    });
});

// Обработка отправки формы (имитация)
feedbackForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Здесь обычно будет код для отправки данных на сервер
    // Для демонстрации просто показываем модальное окно
    
    const formData = {
        name: document.getElementById('name').value,
        phone: document.getElementById('phone').value,
        message: document.getElementById('message').value
    };
    
    console.log('Данные формы:', formData);
    
    // Показываем модальное окно успеха
    successModal.style.display = 'flex';
    
    // Очищаем форму
    feedbackForm.reset();
});

// Добавляем lazy loading для изображений
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => {
        if (img.complete) {
            img.classList.add('loaded');
        } else {
            img.addEventListener('load', () => {
                img.classList.add('loaded');
            });
        }
    });
});