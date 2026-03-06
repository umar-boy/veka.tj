$(document).ready(function () {
    $('#horizontalTab').easyResponsiveTabs({
        type: 'default',     
        width: 'auto',
        fit: true 
    });
});

$(function () {
    $("#slider").responsiveSlides({
        auto: true,
        nav: true,
        speed: 500,
        namespace: "callbacks",
        pager: true,
    });
});


let slides = document.querySelectorAll('.slide');
let current = 0;

function showSlide(index) {
  const slidesContainer = document.querySelector('.slides');
  slidesContainer.style.transform = `translateX(-${index * 100}%)`;
}

document.querySelector('.next').addEventListener('click', () => {
  current = (current + 1) % slides.length;
  showSlide(current);
});

document.querySelector('.prev').addEventListener('click', () => {
  current = (current - 1 + slides.length) % slides.length;
  showSlide(current);
});


setInterval(() => {
  current = (current + 1) % slides.length;
  showSlide(current);
}, 4000);



let currentStep = 1;
const totalSteps = 4;

function selectCard(element) {

    const currentStepDiv = document.querySelector(`.step-content[data-step="${currentStep}"]`);
    currentStepDiv.querySelectorAll('.quiz-card').forEach(card => card.classList.remove('active'));
    

    element.classList.add('active');
}

function changeStep(direction) {
 
    document.querySelector(`.step-content[data-step="${currentStep}"]`).classList.remove('active');

    currentStep += direction;
    

    if (currentStep < 1) currentStep = 1;
    if (currentStep > totalSteps) {
        alert("Опрос завершен! Мы свяжемся с вами.");
        currentStep = totalSteps;
    }

   
    document.querySelector(`.step-content[data-step="${currentStep}"]`).classList.add('active');
  
    document.getElementById('current-step-num').innerText = currentStep;
    document.getElementById('prevBtn').disabled = (currentStep === 1);
    
  
    const texts = ["Куда ставим?", "Материал профиля?", "Цвет окон?", "Нужен ли монтаж?"];
    document.getElementById('step-text').innerText = texts[currentStep - 1];
    
    if (currentStep === totalSteps) {
        document.getElementById('nextBtn');
    } else {
        document.getElementById('nextBtn').innerText = "Далее";
    }
}


const phoneInput = document.querySelector("#phone");
 
    const input = document.querySelector("#phone");
    
   
    const iti = window.intlTelInput(input, {
        initialCountry: "tj", 
        separateDialCode: true, 
        preferredCountries: ["tj", "ru", "uz"],
        utilsScript: "https://cdn.jsdelivr.net/npm/intl-tel-input@18.2.1/build/js/utils.js"
    });

  
    document.getElementById('bookingForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('userName').value;
        const city = document.getElementById('userCity').value;
        const fullPhone = iti.getNumber(); 
        
        const whatsappNumber = "992990000050";
        const message = `🪟 *Новая заявка на окна*\n\n👤 Имя: ${name}\n🏙️ Город: ${city}\n📞 Тел: ${fullPhone}`;
        
        const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank');
    });


    











