const products = [
    { name: "ARTLINE", desc: "Новый образец элегантности. Пластиковые детали окна исчезают из поля зрения.", kam: "6 / 6", eff: "A++", img: "image/L1.png" },
    { name: "SOFTLINE 82", desc: "Инновационная энергоэффективная система для высоких требований будущего.", kam: "7 / 6", eff: "A++", img: "image/L2.png" },
    { name: "EVOLUTION", desc: "Evoluton – это окно, в котором высочайшая функциональность современных технологий уникальным образом сочетается с благородными чертами классического рисунка окна, придавая ему новую, яркую индивидуальность..", kam: "5", eff: "A+", img: "image/L3.png" },
    { name: "VEKAMOTION 82", desc: "Рама, которую почти не видно. Новый уникальный внешний вид от VEKAMOTION — минимально видимая рама. Максимальное заглубление по периметру, максимум света, тепла и комфорта.", kam: "5 / 7", eff: "A++", img: "image/L4.png" },
    { name: "VEKAMOTION 82 MAX", desc: "ЭНовая система подъёмно-раздвижных дверей. VEKAMOTION MAX — дизайнерский вариант с увеличенной площадью остекления. Позволяет использовать стеклопакеты ещё больших размеров.", kam: "5 / 7", eff: "A++", img: "image/L5.png" },
    { name: "Softline", desc: "Профильная система для профессиональных решений в оконном бизнесе.", kam: "7 / 6", eff: "A++", img: "image/L6.png" },
    { name: "EUROLINE", desc: "Универсальная система для стандартных оконных проемов и лоджий.", kam: "3", eff: "A", img: "image/L7.png" },
    { name: "Sunline", desc: "Раздвижная система остекления балконов и лоджий.", kam: "4", eff: "A", img: "image/L8.png" }
];


for(let i = 1; i <= 8; i++) {
    products.push({
        name: `VEKA OPTIMA ${i}`,
        desc: `Надежный профиль VEKA, адаптированный под климат Таджикистана. Гарантия качества.`,
        kam: "5 / 6",
        eff: "A+",
        img: `image/L${(i % 8) + 1}.png` 
    });
}

let currentPage = 1;
const itemsPerPage = 8;

function renderCatalog() {
    const grid = document.getElementById('catalog-grid');
    grid.innerHTML = '';
    
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const pageItems = products.slice(start, end);

    pageItems.forEach(item => {
        grid.innerHTML += `
            <div class="product-card">
                <div class="card-left">
                    <img src="${item.img}" alt="${item.name}" class="product-img" onerror="this.src='https://via.placeholder.com/150?text=VEKA'">
                    <div class="specs">
                        <div>${item.kam}<span>Камер</span></div>
                        <div>${item.eff}<span>Энергоэфф.</span></div>
                    </div>
                </div>
                <div class="card-right">
                    <div class="product-name">${item.name}</div>
                    <div class="product-desc">${item.desc}</div>
                    <a href="#" class="btn-more">Подробнее</a>
                </div>
            </div>
        `;
    });

    document.getElementById('pageIndicator').innerText = `Страница ${currentPage} из 2`;
    document.getElementById('prevBtn').disabled = currentPage === 1;
    document.getElementById('nextBtn').disabled = currentPage === 2;
}

function changePage(step) {
    currentPage += step;
    renderCatalog();
    window.scrollTo({top: 0, behavior: 'smooth'});
}

renderCatalog();

let page = 1;
        const total = 3;
        const indicator = document.getElementById('pInd');

        document.getElementById('nBtn').onclick = () => {
            if (page < total) { page++; update(); }
        };
        document.getElementById('pBtn').onclick = () => {
            if (page > 1) { page--; update(); }
        };

        function update() {
            indicator.innerText = `${page}/${total}`;
  
        }