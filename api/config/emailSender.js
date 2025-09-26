const nodemailer = require('nodemailer')

module.exports = async (recepient, subject, body) => {
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.GMAIL_USER, 
            pass: process.env.GMAIL_PASSWORD, 
        },
    });

    try {
        const info = await transporter.sendMail({
            from: `Selfie`,
            to: recepient,
            subject: subject,
            text: body,
        });

        console.log("Email sent:", info.messageId);
        return("Success");
  } catch (error) {
        console.error("Error sending email:", error);
        return("Error");
  }
}