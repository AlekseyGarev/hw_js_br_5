let xhr = new XMLHttpRequest();

xhr.addEventListener('readystatechange', () => {
    if (xhr.readyState === xhr.DONE && xhr.status >= 200 && xhr.status < 300) {
        const loader = document.getElementById('loader');
        loader.classList.remove('loader_active');

        const rawData = JSON.parse(xhr.responseText);
        const valutes = rawData.response.Valute;

        const itemsContainer = document.getElementById('items');
        itemsContainer.innerHTML = '';

        for (let key in valutes) {
            const currency = valutes[key];
            const itemHtml = `
                <div class="item">
                    <div class="item__code">${currency.CharCode}</div>
                    <div class="item__value">${currency.Value}</div>
                    <div class="item__currency">руб.</div>
                </div>
            `;
            itemsContainer.insertAdjacentHTML('beforeend', itemHtml);
        }
    }
});
    
xhr.open('GET', 'https://students.netoservices.ru/nestjs-backend/slow-get-courses');
xhr.setRequestHeader('Content-Type', 'application/json');
xhr.send();