const draggable = document.querySelectorAll('.draggable');
const dropzone = document.querySelectorAll('.dropzone');

draggable.forEach(img => {

    img.addEventListener('dragstart', (event) => {
        img.classList.add('dragging');
        event.dataTransfer.setData('text/plain', img.id || img.src);    
    });

    img.addEventListener('dragend', () => {
        img.classList.remove('dragging');
    });
});

dropzone.forEach(zone => {

    zone.addEventListener('dragenter', (event) => {
        event.preventDefault();
        zone.classList.add('over');
    });

    zone.addEventListener('dragover', (event) => {
        event.preventDefault();
    });

    zone.addEventListener('dragleave', () => {
        zone.classList.remove('over');
    });

    zone.addEventListener('drop', (event) => {
        event.preventDefault();
        zone.classList.remove('over');

        const dragging = document.querySelector('.dragging');

        if (dragging) {
            zone.innerHTML = '';
            zone.appendChild(dragging);
            return;
        }

        const data = event.dataTransfer.getData('text/plain');

        if (data) {
            const maybeEl = document.getElementById(data);

            if (maybeEl) {
                zone.innerHTML = '';
                zone.appendChild(maybeEl);
            } else {
                const img = document.createElement('img');
                img.src = data;
                img.classList.add('draggable');
                img.setAttribute('draggable', 'true');
                zone.innerHTML = '';
                zone.appendChild(img);
            }
        }
    });
});