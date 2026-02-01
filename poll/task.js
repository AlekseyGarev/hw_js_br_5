let xhr = new XMLHttpRequest();

xhr.addEventListener('readystatechange', () => {
    if (xhr.readyState === xhr.DONE && xhr.status >= 200 && xhr.status < 300) {
        console.log(xhr.responseText);
        
        const rawData = JSON.parse(xhr.responseText);
        const title = document.getElementById('poll__title');
        const answersContainer = document.getElementById('poll__answers');

        title.textContent = rawData.data.title;

        answersContainer.innerHTML = '';

        rawData.data.answers.forEach(answerText => {
            const btn = `
                <button class="poll__answer">
                    ${answerText}
                </button>    
            `;
            answersContainer.insertAdjacentHTML('beforeend', btn);
        });

        const buttons = answersContainer.querySelectorAll('.poll__answer');
        buttons.forEach(button => {
            button.addEventListener('click', () => {
                alert('Спасибо, ваш голос засчитан!');
            });
        });
    }
});

xhr.open('GET', 'https://students.netoservices.ru/nestjs-backend/poll');
xhr.send();