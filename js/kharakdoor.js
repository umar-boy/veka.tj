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



















































