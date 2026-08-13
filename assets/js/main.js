// ============================================
// MAIN.JS - Главный скрипт с слайдером
// ============================================

document.addEventListener('DOMContentLoaded', function () {
    console.log('Main.js загружен!');

    // ============================================
    // 1. МАССИВ С ИЗОБРАЖЕНИЯМИ ДЛЯ СЛАЙДЕРА
    // ============================================
    const images = [
        '/assets/images/them1.jpg',
        '/assets/images/them2.jpg',
        '/assets/images/them3.jpg',
        '/assets/images/them4.jpg',
        '/assets/images/them1.jpg',
        // ← ДОБАВЛЯЙ СВОИ КАРТИНКИ СЮДА
    ];

    // ============================================
    // 2. СОЗДАНИЕ СЛАЙДЕРА
    // ============================================
    const track = document.getElementById('sliderTrack');
    if (track) {
        // Очищаем трек
        track.innerHTML = '';

        // Цвета для заглушек
        const colors = ['#2b5278', '#1e3f5f', '#17212b', '#4fc3f7', '#6d8a9e', '#0b141a'];
        const fallbackTexts = ['Keevok', 'Chat', 'Общайся', 'Веселись', 'Будь на связи'];

        if (images.length === 0) {
            // Если нет картинок — создаём цветные заглушки
            for (let i = 0; i < 9; i++) {
                const slide = document.createElement('div');
                slide.className = 'slider_slide';
                const color = colors[i % colors.length];
                const text = fallbackTexts[i % fallbackTexts.length];
                slide.style.background = `linear-gradient(135deg, ${color}, #0b141a)`;
                slide.innerHTML = `
                    <div style="display:flex;align-items:center;justify-content:center;height:100%;color:#fff;font-size:32px;font-weight:bold;text-shadow:0 2px 20px rgba(0,0,0,0.5);">
                        ${text}
                    </div>
                `;
                track.appendChild(slide);
            }
        } else {
            // Создаём слайды из картинок (3 копии для бесконечного эффекта)
            const allImages = [...images, ...images, ...images];

            allImages.forEach((url, index) => {
                const slide = document.createElement('div');
                slide.className = 'slider_slide';

                // Создаём изображение
                const img = document.createElement('img');
                img.src = url;
                img.alt = 'Slide';
                img.loading = 'lazy';
                img.style.width = '100%';
                img.style.height = '100%';
                img.style.objectFit = 'cover';

                // ✅ Если картинка не загрузилась — показываем текст на цветном фоне
                img.onerror = function () {
                    // Удаляем img
                    this.remove();

                    // Добавляем цветной фон с текстом
                    const color = colors[index % colors.length];
                    const text = fallbackTexts[index % fallbackTexts.length];

                    slide.style.background = `linear-gradient(135deg, ${color}, #0b141a)`;
                    slide.innerHTML = `
                        <div style="display:flex;align-items:center;justify-content:center;height:100%;color:#fff;font-size:32px;font-weight:bold;text-shadow:0 2px 20px rgba(0,0,0,0.5);padding:20px;text-align:center;">
                            ${text}
                        </div>
                    `;

                    console.warn('⚠️ Картинка не загружена:', url);
                };

                slide.appendChild(img);
                track.appendChild(slide);
            });
        }

        // Запускаем анимацию
        track.style.animation = 'scrollSlides 25s linear infinite';

    }

    // ============================================
    // 3. ПЛАВНЫЙ СКРОЛЛ
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#' || href === '') return;

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ============================================
    // 4. АНИМАЦИЯ ПРИ СКРОЛЛЕ
    // ============================================
    const sections = document.querySelectorAll('.features_section, .download_section, .about_section, .how_it_works, .faq_section, .contact_section');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => {
        observer.observe(section);
    });

    // ============================================
    // 5. FAQ
    // ============================================
    window.toggleFAQ = function (element) {
        const item = element.parentElement;
        const isActive = item.classList.contains('active');

        document.querySelectorAll('.faq_item').forEach(el => {
            el.classList.remove('active');
        });

        if (!isActive) {
            item.classList.add('active');
        }
    };

    // ============================================
    // ЧАТ-БОТ С РАСШИРЕННЫМИ ОТВЕТАМИ
    // ============================================

    window.sendBotMessage = function () {
        const input = document.getElementById('botInput');
        if (!input) return;

        const text = input.value.trim();
        if (!text) return;

        const messages = document.getElementById('botMessages');
        if (!messages) return;

        // Сообщение пользователя
        const userMsg = document.createElement('div');
        userMsg.className = 'user_message';
        userMsg.textContent = text;
        messages.appendChild(userMsg);
        input.value = '';
        messages.scrollTop = messages.scrollHeight;

        // Ответ бота
        setTimeout(() => {
            const answer = getBotAnswer(text);
            const botMsg = document.createElement('div');
            botMsg.className = 'bot_message';
            botMsg.innerHTML = `
            <div class="bot_avatar"><i class="fas fa-robot"></i></div>
            <div class="bot_bubble">${answer}</div>
        `;
            messages.appendChild(botMsg);
            messages.scrollTop = messages.scrollHeight;
        }, 500);
    };

    // ============================================
    // 7. ФОРМА КОНТАКТОВ
    // ============================================
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const name = document.getElementById('contactName');
            const email = document.getElementById('contactEmail');
            const message = document.getElementById('contactMessage');

            if (!name.value || !email.value || !message.value) {
                alert('Пожалуйста, заполните все обязательные поля!');
                return;
            }

            const submitBtn = this.querySelector('.contact_submit');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Отправка...';
            submitBtn.disabled = true;

            setTimeout(() => {
                submitBtn.innerHTML = '<i class="fas fa-check"></i> Отправлено!';
                submitBtn.style.background = '#4caf50';
                this.reset();

                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.style.background = '';
                    submitBtn.disabled = false;
                }, 3000);
            }, 2000);
        });
    }

    console.log('✅ Все функции загружены!');
});