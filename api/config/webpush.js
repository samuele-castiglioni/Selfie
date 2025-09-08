const webpush = require('web-push'); // npm i --save web-push @types/web-push

const PUBLIC_VAPID_KEY = 'BNiE_J6FXKk1f18beCLDmgMQaXXR8Cp17EGQCuuvyzvi3l6X8uDli3tSCcPqv5Ah8Ol-kEsBftYsr6UCSXPP-VY';
const PRIVATE_VAPID_KEY = '69YrxxhmWP1dweEbLgc9iotg4M0PSJm0JyUh48rC80E';

module.exports = () => {
    webpush.setVapidDetails(
        'mailto:your-email@example.com', // TODO: using this????
        PUBLIC_VAPID_KEY,
        PRIVATE_VAPID_KEY
    )
}
