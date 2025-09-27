const webpush = require('web-push');

module.exports = () => {
  const publicKey = process.env.PUBLIC_VAPID_KEY;
  const privateKey = process.env.PRIVATE_VAPID_KEY;

  if (!publicKey || !privateKey) throw new Error('VAPID keys are missing. Please check your .env file.');

  try{
    webpush.setVapidDetails(
        `mailto:${process.env.GMAIL_USER}`, 
        publicKey,
        privateKey
    );
  }catch(error){
    console.error('Error setting VAPID details:', error);
  }
};