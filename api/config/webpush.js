const webpush = require('web-push'); // npm i --save web-push @types/web-push

module.exports = () => {
    webpush.setVapidDetails(
        'mailto:your-email@example.com', // additional for error handling
        process.env.PUBLIC_VAPID_KEY,
        process.env.PRIVATE_VAPID_KEY
    )
}
