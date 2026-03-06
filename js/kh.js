
    const images = [
    'image/t1.png',
    'image/t2.png',
    'image/t3.png',
    'image/t4.png',
    'image/t5.png',
    'image/t6.png',
    ];

    let currentIndex = 0;

    const mainImage = document.getElementById('mainImage');
    const counter = document.getElementById('counter');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    function updateGallery() {
        if (images.length === 0) return;
        mainImage.src = images[currentIndex];
        
        let currentNum = (currentIndex + 1).toString().padStart(2, '0');
        let totalNum = images.length.toString().padStart(2, '0');
        
        counter.textContent = `${currentNum}/${totalNum}`;
    }

    nextBtn.onclick = function() {
        currentIndex = (currentIndex + 1) % images.length;
        updateGallery();
    };

    prevBtn.onclick = function() {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        updateGallery();
    };

    window.onload = updateGallery;
const techData = [
    {
        title: "Надежность",
        text: "Раздвижная многомерная система остекления балконов и лоджий для их надежной защиты.",
        icon: "icon1.png"
    },
    {
        title: "Уплотнители",
        text: "Плотное щеточное уплотнение, исключающее продувание конструкции",

        icon: "icon2.png"
    },
    {
        title: "Фурнитура",
        text: "Специальная высококачественная фурнитура VEKA Sunline.",
        icon: "icon3.png"
    },
        {
        title: "Нестандартные размеры", 
        text: "Применение алюминиевого рельса позволяет изготавливать элементы нестандартных размеров. На конструкции может устанавливаться москитная сетка",
        icon: "icon4.png"
    },
 
];
function showInfo(index) {
    currentIndex = index;
    const item = techData[index];
    
 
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
