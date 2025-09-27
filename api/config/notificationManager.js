const cron = require('node-cron')
const { RRule } = require('rrule')
const emailSender = require('../utils/emailSender')
const webpush = require('web-push');

const notification = require('../models/notification')
const user = require('../models/user')


class contacts {
    constructor(email=null, cellphone=null, subcriptions=null) {
        this.email = email,
        this.cellphone = cellphone,
        this.subcriptions = subcriptions
    }
}

const fetchContacts = async (userId) => {
    try {
        const contacts = await user.findById(userId).select('email cellphone subscriptions').populate('subscriptions')
        if (!contacts) {
            console.log("No contacts found for userId: ", userId)
            return new contacts()
        }
        return new contacts(contacts.email, contacts.cellphone, contacts.subscriptions)
    } catch (error) {
        console.error('Error fetching contacts:', error)
        return new contacts()
    }
}

const fetchNotifications = async () => {
     try {
        const now = new Date()
        const oneMinuteLater = new Date(now.getTime() + 60 * 1000)
        
        const notifications = await notification.find({
            date: { $gte: now, $lt: oneMinuteLater }, 
            ack: { $ne: true }
        }).populate('event')
        
        console.log(`Found ${notifications.length} notifications to process`)
        return notifications
    } catch (error) {
        console.error('Error fetching notifications:', error)
        return []
    }
}
const sendSubscriptionNotification = async (subscriptions, event, userId) => {
    if (!subscriptions || subscriptions.length === 0) {
        console.log('No subscriptions found for user:', userId)
        return
    }
    
    const payload = JSON.stringify({
        title: event.title,
        body: `Event starts at: ${event.start}`, 
    })

    for (const subscription of subscriptions) {
        try {
            await webpush.sendNotification(subscription, payload)
            console.log('Push notification sent successfully')
        } catch (error) {
            console.error('Error sending notification:', error)
            if (error.statusCode === 410 || error.statusCode === 404) {
                await userModel.updateOne(
                    { _id: userId },
                    { $pull: { subscriptions: subscription._id } }
                )
                console.log('Removed invalid subscription:', subscription._id)
            }
        }
    }
}

const userContacts = new Map(); // { key: userId, value : contacts}

setInterval(() => {
    userContacts.clear()
}, 60 * 60 * 1000)

module.exports = () => { 
    cron.schedule('* * * * *', async () => {
        try{
            const notifications = await fetchNotifications();

            for(const notification of notifications) {
                const userId = notification.event.user;
                const methods = notification.methods; 

                if (!userContacts.has(userId)) userContacts.set(userId, await fetchContacts(userId));

                const notificationPromises = methods.map(async (method) => {
                    switch (method) {
                        case 'subscription':
                            if (contacts.subscriptions && contacts.subscriptions.length > 0) {
                                await sendSubscriptionNotification(contacts.subscriptions, notification.event, userId)
                            } else {
                                console.log('No subscriptions found for user:', userId)
                            }
                            break
                        case 'email':
                            if (contacts.email) {
                                const emailBody = `Event: ${notification.event.title}\nStart: ${notification.event.start}`
                                await emailSender(contacts.email, notification.event.title, emailBody)
                            } else {
                                console.log('No email found for user:', userId)
                            }
                            break
                        case 'whatsapp':
                            if (contacts.cellphone) {
                                await whatsappMessenger(contacts.cellphone, notification.event.title, notification.event.start)
                            } else {
                                console.log('No cellphone found for user:', userId)
                            }
                            break
                        default:
                            console.log('Unknown notification method:', method)
                    }
                })

                await Promise.allSettled(notificationPromises)

                if (notification.repeat) {
                    const rule = RRule.fromString(notification.repeat)
                    const nextDate = rule.after(new Date(), true)
                    notification.date = nextDate
                } else {
                    notification.ack = true
                }
                
                await notification.save()
                console.log('Notification processed and updated')
            }
        }catch(error){
            console.log("Cron error: ", error);
        }
    })
}