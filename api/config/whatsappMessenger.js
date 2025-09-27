const accountSid = 'AC5e917bfe45787618ba9569458a59c992';
const authToken = 'fbabe1b0e26b75fd237113431052fbcc';
const client = require('twilio')(accountSid, authToken);

module.exports = (cellphone, eventTitle, eventDate) => {
    client.messages
        .create({
            from: 'whatsapp:+14155238886',
            body: `Reminder: You have an upcoming event titled "${eventTitle}" scheduled for ${eventDate}.`,
            to: `whatsapp:+${cellphone}`
        })
        .then(message => console.log(message.sid))
        .done();
}