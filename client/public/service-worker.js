self.addEventListener('push', (event) => {
    console.log('SW Push event received: ', event.data?.text())
    const data = event.data.json();

    event.waitUntil(
        self.registration.showNotification(data.title, {
            body : data.body,
        })
    );
});

self.addEventListener('notificationclick', (event) => {
    event.notification.close();
});