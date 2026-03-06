document.querySelectorAll('.swatch-item').forEach(item => {
  item.addEventListener('click', function() {
    document.querySelectorAll('.swatch-item').forEach(el => el.classList.remove('active'));
    this.classList.add('active');

    const newSrc = this.getAttribute('data-window-src');
    const colorName = this.getAttribute('data-name');
    const windowImg = document.getElementById('main-window');

    windowImg.style.opacity = '0.3';
    setTimeout(() => {
      windowImg.src = newSrc;
      document.getElementById('window-color-name').textContent = colorName;
      windowImg.style.opacity = '1';
    }, 150);
  });
});


// 1. Создаем массив из 10 ваших фото
const myPhotos = [
    'image/1.png',
    'image/2.png',
    'image/3.png',
    'image/4.png',
    'image/5.png',
    'image/6.png',
    'image/7.png',
    'image/8.png',
    'image/9.png',
    'image/10.png'
];

let currentIndex = 0;

const imgElement = document.getElementById('gallery-img');
const currentText = document.getElementById('current');
const totalText = document.getElementById('total');

// Устанавливаем общее количество
totalText.innerText = myPhotos.length < 10 ? `0${myPhotos.length}` : myPhotos.length;

function updateGallery() {
    // Эффект легкого исчезновения перед сменой
    imgElement.style.opacity = '0.5';
    
    setTimeout(() => {
        // Меняем путь к фото
        imgElement.src = myPhotos[currentIndex];
        
        // Обновляем цифру счетчика (с добавлением 0 спереди)
        let displayNum = currentIndex + 1;
        currentText.innerText = displayNum < 10 ? `0${displayNum}` : displayNum;
        
        imgElement.style.opacity = '1';
    }, 200);
}

function nextSlide() {
    currentIndex++;
    if (currentIndex >= myPhotos.length) {
        currentIndex = 0; // Возврат к первому фото
    }
    updateGallery();
}

function prevSlide() {
    currentIndex--;
    if (currentIndex < 0) {
        currentIndex = myPhotos.length - 1; 
    }
    updateGallery();
}

const techData = [
    {
        title: "Энергоэффективность",
        text: "Мультифункциональное стекло благодаря инновационному напылению, которое не воспринимает человеческий глаз, отражает энергию в обе стороны, поэтому надежно защищает помещение не только от излишнего тепла в летние дни, но и сохраняет тепло внутри помещения зимой. При этом видимую, полезную для человека часть спектра солнечного света это стекло беспрепятственно пропускает, что очень важно в пасмурную погоду. Зимой данная опция помогает экономить на обогреве, сберегая в помещении тепло. В знойные дни она сохраняет прохладу и снижает расходы электроэнергии, затрачиваемой на кондиционирование.",
        icon: "icon1.png"
    },
    {
        title: "Уплотнители",
        text: "Качественные уплотнения из современных материалов обеспечивают высокие изолирующие свойства конструкции как в жару, так и в холодное время года.",
        icon: "icon2.png"
    },
    {
        title: "Современный профиль",
        text: "Классическая стабильная пятикамерная система оконных профилей с превосходными изолирующими характеристиками.",
        icon: "icon3.png"
    },
 
];


function showInfo(index) {
    currentIndex = index;
    const item = techData[index];
    
    // Обновляем текст и заголовок
    document.getElementById('info-title').innerText = item.title;
    document.getElementById('info-text').innerText = item.text;
    document.getElementById('curr-idx').innerText = `0${index + 1}`;

    const buttons = document.querySelectorAll('.hotspot');
    buttons.forEach((btn, i) => {
        btn.classList.toggle('active', i === index);
    });
}

function nextInfo() {
    let next = (currentIndex + 1) % techData.length;
    showInfo(next);
}

function prevInfo() {
    let prev = (currentIndex - 1 + techData.length) % techData.length;
    showInfo(prev);
}

document.getElementById('total-idx').innerText = `0${techData.length}`;