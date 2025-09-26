import ical, { ICalEventRepeatingFreq } from 'ical-generator';
import type { CalendarEvent } from './EventEditor';
import { RRule } from 'rrule';

const frequencyMap: Record<number, ICalEventRepeatingFreq> = {
    [RRule.DAILY]: ICalEventRepeatingFreq.DAILY,
    [RRule.WEEKLY]: ICalEventRepeatingFreq.WEEKLY,
    [RRule.MONTHLY]: ICalEventRepeatingFreq.MONTHLY,
    [RRule.YEARLY]: ICalEventRepeatingFreq.YEARLY,
}

export const ConvertEventToIcal = (event : CalendarEvent) => {
    const calendar = ical({ name : "Selfie calendar"});

    const icalEvent = calendar.createEvent({
        start: event.start.toDate(),
        end: event.end?.toDate(),
        summary: event.title,
        description: "",
        location: "",
        url: ""
    })

    if (event.rrule) {
        icalEvent.repeating({
            freq: frequencyMap[Number(event.rrule.freq)],
            count: event.rrule.count,
            interval: event.rrule.interval,
        });
    }

    return calendar;
}