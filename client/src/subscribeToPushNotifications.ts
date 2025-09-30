const publicVAPID = 'BNiE_J6FXKk1f18beCLDmgMQaXXR8Cp17EGQCuuvyzvi3l6X8uDli3tSCcPqv5Ah8Ol-kEsBftYsr6UCSXPP-VY'

const urlBase64ToUint8Array = (base64String: string) => {
  const padding = '='.repeat((4 - base64String.length % 4) % 4);
  const base64 = (base64String + padding)
    .replace(/\-/g, '+')
    .replace(/_/g, '/');

  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);

  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
};

export const subscribeToPushNotifications = async () => {
  if (!('serviceWorker' in navigator) || !('PushManager' in window)) {
    return;
  }

  const permission = await Notification.requestPermission();
  if (permission !== 'granted') {
    return;
  }

  await navigator.serviceWorker.register('/service-worker.js');

  const registration = await navigator.serviceWorker.ready;

  const existingSubscription = await registration.pushManager.getSubscription();
  if (existingSubscription !== null) {
    return;
  }

  // Subscribe to push notifications
  const subscription = await registration.pushManager.subscribe({
    userVisibleOnly: true,
    applicationServerKey: urlBase64ToUint8Array(publicVAPID),
  });

  window.APIHost.post(`/api/users/${window.getUserID}/subscription`, subscription)
    .then()
    .catch()
};

window.subscribe = async () => await subscribeToPushNotifications();