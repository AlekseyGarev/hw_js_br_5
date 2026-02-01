const progress = document.getElementById('progress');
const form = document.getElementById('form');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(form);

    const xhr = new XMLHttpRequest();
    
    xhr.upload.addEventListener('progress', (event) => {
        if (event.lengthComputable) {
            progress.value = event.loaded / event.total;
        }
    });

    xhr.upload.addEventListener('load', () => {
        console.log('Загрузка завершена успешно');
        progress.value = 1.0; 
    });

    xhr.onerror = () => {
        console.error('Произошла ошибка при соединении с сервером');
    };

    xhr.open('POST', form.getAttribute('action'));
    xhr.send(formData);
});