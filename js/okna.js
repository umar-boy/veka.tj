    const toggle = document.getElementById('menuToggle');
    const nav = document.getElementById('mainNav');
    toggle.onclick = () => nav.classList.toggle('active');


window.onload = function() {
document.addEventListener("DOMContentLoaded", function() {
    const phoneInput = document.querySelector("#phone");
    
    if (phoneInput) {
        // Инициализируем ввод телефона
        const iti = window.intlTelInput(phoneInput, {
            initialCountry: "tj",
            separateDialCode: true,
            utilsScript: "https://cdn.jsdelivr.net/npm/intl-tel-input@18.2.1/build/js/utils.js"
        });

        const form = document.getElementById('bookingForm');
        
        if (form) {
            form.onsubmit = function(e) {
                e.preventDefault(); 
                
                try {
                    // Собираем данные из полей
                    const name = document.getElementById('userName').value;
                    const city = document.getElementById('userCity').value;
                    const messageText = document.getElementById('userMessage').value;
                    
                    // Получаем полный номер (+992...)
                    const fullPhone = iti.getNumber();

                    // Проверяем номер на правильность
                    if (!iti.isValidNumber()) {
                        alert("Пожалуйста, введите корректный номер телефона!");
                        return false;
                    }

                    // Ваш WhatsApp номер (куда придет заявка)
                    const whatsappTarget = "992990000050"; 
                    
                    // Формируем текст
                    const text = `🪟 *ЗАЯВКА VEKA ТАДЖИКИСТАН*\n\n` +
                                 `👤 *Имя:* ${name}\n` +
                                 `🏙️ *Город:* ${city}\n` +
                                 `📞 *Тел:* ${fullPhone}\n` +
                                 `💬 *Сообщение:* ${messageText}`;
                    
                    // Кодируем текст для ссылки
                    const encodedText = encodeURIComponent(text);
                    const url = `https://wa.me/${whatsappTarget}?text=${encodedText}`;
                    
                    // Пробуем открыть в новой вкладке
                    const win = window.open(url, '_blank');
                    if (!win) {
                        // Если браузер блокирует окно, открываем в текущей
                        window.location.href = url;
                    }
                    
                } catch (err) {
                    console.error("Ошибка:", err);
                    alert("Произошла ошибка. Проверьте консоль браузера.");
                }

                return false; 
            };
        }
    }
});}