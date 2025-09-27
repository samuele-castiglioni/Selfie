const cron = require('node-cron')
const { RRule } = require('rrule')

class contacts {
    constructor(email=null, phoneNumber=null, subcriptions=null) {
        this.email = email,
        this.phoneNumber = phoneNumber,
        this.subcriptions = subcriptions
    }
}

const fetchContacts = async (userId) => {
    const email = null
    const phoneNumber = null
    const subcriptions = null
    // TODO fetch contacts from db
    return new contacts(email, phoneNumber, subcriptions)
}

const fetchEvents = async () => {
    const events = []
    // TODO fetch events from db by nextDate
    return events
}


const userContacts = new Map(); // { key: userId, value : contacts}

module.exports = () => { 
    cron.schedule('* * * * *', async () => {
        const events = await fetchEvents();

        for(const event of events) {
            const rule = new RRule({
                freq : event.notification.repeat.freq,
                interval : event.notification.repeat.interval,
                dtstart: event.notification.repeat.dtstart,
                until: event.notification.repeat.until,
                count: event.notification.repeat.count,
                byweekday: event.notification.repeat.byweekday,
                bymonthday: event.notification.repeat.bymonthday,
            });    

            const methods = event.notification.method; 
            if (!userContacts.has(event.userId)) {
                userContacts.set(event.userId, new contacts());
                userContacts = await fetchContacts(event.userId);
            }

            // TODO send notifications
            for(const method of methods) {
                switch(method){
                    case 'subscription':
                        
                        break
                    case 'email':
                        
                        break
                    case 'whatsapp':

                        break
                }
            }

            const nextDate = rule.after(new Date(), true);
            event.notification.nextDate = nextDate;
            // TODO save updated event in db
        }

    })
}