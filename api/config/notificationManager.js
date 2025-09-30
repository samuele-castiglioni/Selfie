const cron = require('node-cron')
const { RRule } = require('rrule')
const emailSender = require('../utils/emailSender')
const webpush = require('web-push');

const Notification = require('../models/notification')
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
            return new contacts()
        }
        return new contacts(contacts.email, contacts.cellphone, contacts.subscriptions)
    } catch (error) {
        return new contacts()
    }
}

const fetchNotifications = async () => {
     try {
        const now = new Date()
        const oneMinuteLater = new Date(now.getTime() + 60 * 1000)
        
        const notifications = await Notification.find({
            date: { $gte: now, $lt: oneMinuteLater }, 
            ack: { $ne: true }
        }).populate('event')
        
        return notifications
    } catch (error) {
        return []
    }
}
const sendSubscriptionNotification = async (subscriptions, event, userId) => {
    if (!subscriptions || subscriptions.length === 0) {
        return
    }
    
    const payload = JSON.stringify({
        title: event.title,
        body: `Event starts at: ${event.start}`, 
    })

    for (const subscription of subscriptions) {
        try {
            await webpush.sendNotification(subscription, payload)
        } catch (error) {
            if (error.statusCode === 410 || error.statusCode === 404) {
                await user.updateOne(
                    { _id: userId },
                    { $pull: { subscriptions: subscription._id } }
                )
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
                            }
                            break
                        case 'email':
                            if (contacts.email) {
                                const emailBody = `Event: ${notification.event.title}\nStart: ${notification.event.start}`
                                await emailSender(contacts.email, notification.event.title, emailBody)
                            } else {
                            }
                            break
                        case 'whatsapp':
                            if (contacts.cellphone) {
                                await whatsappMessenger(contacts.cellphone, notification.event.title, notification.event.start)
                            } else {
                            }
                            break
                        default:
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
            }
        }catch(error){
        }
    })
}