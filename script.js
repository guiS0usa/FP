let prevButton = document.getElementById('prev');
let nextButton = document.getElementById('next');
let container = document.querySelector('.container');
let list = container.querySelector('.list');
let indicator = document.querySelector('.indicators');

// Função para atualizar a lista de itens e indicadores dinamicamente
function updateItems() {
    items = container.querySelectorAll('.list .item');
    dots = indicator.querySelectorAll('ul li');
    lastposition = items.length - 1;
}

// Configuração inicial da galeria
let active = 0;
let firstposition = 0;
let items;
let dots;
let lastposition;
updateItems(); // Inicializar os itens e indicadores

function setSlider() {
    let itemOld = container.querySelector('.list .item.active');
    if (itemOld) itemOld.classList.remove('active');

    let dotsOld = indicator.querySelector('ul li.active');
    if (dotsOld) dotsOld.classList.remove('active');

    dots[active].classList.add('active');
    indicator.querySelector('.number').innerHTML = '0' + (active + 1);
    items[active].classList.add('active');
}

// Ação do botão "next"
nextButton.onclick = () => {
    list.style.setProperty('--calculation', 1);
    active = active + 1 > lastposition ? 0 : active + 1;
    setSlider();
};

// Ação do botão "prev"
prevButton.onclick = () => {
    list.style.setProperty('--calculation', -1);
    active = active - 1 < firstposition ? lastposition : active - 1;
    setSlider();
};

// Adiciona um novo item e indicador
function addNewItem(imageSrc, carInfo, carName, description) {
    // Cria o novo item
    let newItem = document.createElement('div');
    newItem.classList.add('item');
    newItem.innerHTML = `
        <div class="car-img">
            <img src="${imageSrc}" alt="imagem carro novo">
        </div>
        <div class="content">
            <p class="car-information">${carInfo}</p>
            <h2>${carName}</h2>
            <p class="description">${description}</p>
            <button class="information">Saiba mais</button>
        </div>
    `;
    list.appendChild(newItem);

    // Cria o novo indicador
    let newDot = document.createElement('li');
    indicator.querySelector('ul').appendChild(newDot);

    // Atualiza os itens e indicadores e define o evento de clique para os novos indicadores
    updateItems();
    setDotClickEvents();
}

// Função para configurar os eventos de clique nos indicadores
function setDotClickEvents() {
    dots.forEach((dot, index) => {
        dot.onclick = () => {
            active = index;
            setSlider();
        };
    });
}

// Exemplo de uso da função addNewItem
addNewItem('./img/Imagens da Câmera/4.png', 'Ano do carro', 'Nome do Carro', 'Descrição do carro novo.');
setDotClickEvents(); // Inicializar eventos de clique nos indicadores

