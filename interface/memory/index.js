const container = document.querySelector('.memory-cards');

const TEST_CARDS = Array.from({ length: 50 }, (_, index) => ({ id: index }));

function initCards(set = TEST_CARDS) {
    for(card of set) {
        const cardElem = document.createElement('div');
        cardElem.classList.add('memory-card');

        const front = document.createElement('div');
        const back = document.createElement('div');

        front.classList.add('front');
        back.classList.add('back');

        cardElem.appendChild(front);
        cardElem.appendChild(back);

        back.innerText = card.id;

        cardElem.onclick = () => cardElem.classList.toggle('active');

        container.appendChild(cardElem);
    }
}

initCards();