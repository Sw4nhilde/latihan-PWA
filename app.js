if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('Service Worker registered:', registration);
            })
            .catch(err => {
                console.error('Service Worker registration failed:', err);
            });
    });
}

const btnNotif = document.getElementById('btn-notif');

function showNotification() {
    if (!('Notification' in window)) {
        alert('This browser does not support notifications.');
        return;
    }

    Notification.requestPermission().then(permission => {
        if (permission === 'granted') {
            const notification = new Notification('Hello from PWA!', {
                body: 'This is a sample notification.',
                icon: '/images/icons/icon-baru-192.png',
                vibrate: [200, 100, 200]
            });

            notification.onclick = () => {
                window.open('https://google.com');
            };
        } else {
            alert('Notification permission denied.');
        }
    });
}

if(btnNotif) {
    btnNotif.addEventListener('click', showNotification);
}