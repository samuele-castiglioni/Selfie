import { useState, useEffect } from 'react';
import { DateTimePicker, renderTimeViewClock } from '@mui/x-date-pickers';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import 'dayjs/locale/en-gb'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs, { Dayjs } from 'dayjs';
import utc from 'dayjs/plugin/utc';
import RRuleEditor, { RRuleData, rrulefromString, rruletoString } from '../RRule/RRuleEditor.tsx';
import NotificationEditor, { DBNotification, fromDBNotification, NotificationData, toDBNotification } from '../Notifications/NotificationEditor.tsx';

import Button from '@mui/material/Button'
import Box from '@mui/material/Box';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import TextField from '@mui/material/TextField';
import {EventInput } from '@fullcalendar/core/index.js';
import { FormLabel, Radio, RadioGroup } from '@mui/material';

dayjs.extend(utc);

enum EventType {
  NORM,
  ALL,
  ACT
}

export type CalendarEvent = {
  start: Dayjs,
  title: string,
  id: string,
  end?: Dayjs,
  activity?: boolean,
  rrule?: RRuleData,
  notification?: NotificationData,
  location?: string
}

export type DBEvent = {
    title: string;
    start: string;
    id?: string;
    end?: string;
    rrule?: string;
    location?: string;
    activity?: boolean;
    notification?: DBNotification;
}

export type EventProps = {
  event?: CalendarEvent,
  date: Dayjs,
  activity?: boolean,
  onSave: (calendarEvent: CalendarEvent) => void,
  onDelete: () => void,
  onCancel: () => void,
}

export const toDBEvent = (event: CalendarEvent) : DBEvent => {
  const e: DBEvent = {
    title: event.title,
    start: event.start.utc().toISOString(),
    end: event.end?.utc().toISOString(),
    rrule: event.rrule ? rruletoString(event.rrule) : undefined,
    location: event.location,
    activity: event.activity,
    notification: event.notification ? toDBNotification(event.notification) : undefined,
    id: event.id || undefined
  }

  return e;
}

export const fromDBEvent = (event: DBEvent) : CalendarEvent => {
  const start = dayjs(event.start);
  const e: CalendarEvent= {
    id: event.id || '',
    title: event.title,
    start: start,
    end: event.end ? dayjs(event.end) : undefined,
    activity: event.activity,
    location: event.location,
    rrule: event.rrule ? rrulefromString(event.rrule) : undefined,
    notification: event.notification ? fromDBNotification(event.notification, start) : undefined
  }

  return e;
}

export const toFullCalendarEvent = (event: CalendarEvent) : EventInput => {
  const e: EventInput = {
    id: event.id,
    title: event.title,
    start: event.start.toDate(),
    end: event.end?.toDate(),
    allDay: !event.end && !event.activity,
    rrule: event.rrule ? rruletoString(event.rrule) : undefined,
    duration: event.rrule && event.end ? event.end.diff(event.start) : undefined, 
    extendedProps: {
      location: event.location,
      notification: event.notification
    }
  };
  return e;
}

// returns a "nice" time based on the clicked date
const defaultDateTime = (date: Dayjs) => {
  const today = dayjs(window.timeMachine);
  if (date.date() === today.date() && date.year() === today.year() && date.month() === today.month()) {
    // if the date is today, set the time 1 hour ahead of the current time, between 9:00 and 20:00, 
    // rolling over to the next day if current time is over 20:00
    if (today.hour() >= 20) {
      date.hour(9);
      date.date(today.date()+1);
    } else if (today.hour()+1 < 9) date.hour(9);
    else date.hour(today.hour()+1);
  }
  else date.hour(9);
  date.minute(0);
  date.second(0);
  date.millisecond(0);
  return date;
}

export default function EventEditor (props : EventProps) {
  const [title, setTitle] = useState<string>(props.event?.title || '');
  const [start, setStart] = useState<Dayjs>(props.event?.start || defaultDateTime(props.date));
  const [end, setEnd] = useState<Dayjs | undefined>(props.event?.end || start);
  const [rrule, setRRule] = useState<RRuleData | undefined>(props.event?.rrule);
  const [notification, setNotification] = useState<NotificationData | undefined>(props.event?.notification);
  const [type, setType] = useState<EventType>(() => {
    if (props.event?.end) return EventType.NORM;
    if (props.event?.activity) return EventType.ACT;
    return EventType.ALL;
  })
  const [location, setLocation] = useState<string | undefined>(props.event?.location);
  const [repeat, setRepeat] = useState<boolean>(rrule ? true : false);
  const [notify, setNotify] = useState<boolean>(notification ? true : false);
  const [duration, setDuration] = useState<number>(end?.diff(start) || 0);

  const handleSave = () => {
    const event: CalendarEvent = {
      title: title,
      start: start,
      end: type === EventType.NORM ? end : undefined,
      rrule: repeat ? rrule : undefined,
      notification: notify ? notification : undefined,
      activity: type === EventType.ACT,
      id: props.event?.id || '',
      location: location
    }
    props.onSave(event);
  }

  useEffect(() => {
    if (notify && notification) {
      setNotification({...notification, repeat: {
        ...notification.repeat, dtstart: start.clone().subtract(notification.offset.days, 'day')
                                                      .subtract(notification.offset.hours, 'hour')
                                                      .subtract(notification.offset.minutes, 'minute')
      }});
    }
  }, [start]);

  useEffect(() => {
    if (type === EventType.NORM){
      setEnd(start.add(duration, 'ms'));
    }
  }, [start])

  return (
    <Box>
      <TextField variant='outlined' label='Title' value={title} onChange={(e) => {
        setTitle(e.target.value);
      }}/>

      <FormLabel id="eventTypeChoice">Event type</FormLabel>
      <RadioGroup
        aria-labelledby="eventTypeChoice"
        defaultValue={type}
      >
        <FormControlLabel value={EventType.NORM} control={<Radio onChange={(e) => {
          if (e.target.checked) setType(EventType.NORM)
        }} />} label="Normal" />
        <FormControlLabel value={EventType.ALL} control={<Radio onChange={(e) => {
          if (e.target.checked) setType(EventType.ALL)
        }} />} label="All Day" />
        <FormControlLabel value={EventType.ACT} control={<Radio onChange={(e) => {
          if (e.target.checked) setType(EventType.ACT)
        }} />} label="Activity" />
      </RadioGroup>

      {/* Datetime picker for the start of the event */}
      <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale='en-gb'>
        <DateTimePicker 
        value={start}
        label='Start'
        onChange={(newTime) => {
          if (newTime === null) return; 
          if (type === EventType.ALL) {
            newTime.hour(8);
          }
          console.log(newTime.toISOString());
          setStart(newTime);
        }} 
        views={type !== EventType.ALL ?
        [
          'year',
          'month',
          'day',
          'hours',
          'minutes',
        ] :
        [
          'year',
          'month',
          'day'
        ]}
        viewRenderers={{
          hours: renderTimeViewClock,
          minutes: renderTimeViewClock,
          seconds: renderTimeViewClock,
        }}/>
      </LocalizationProvider>
      
      {/* Datetime picker for end of event, only shown if this is a normal event */}
      {type === EventType.NORM ? (
      <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale='en-gb'>
        <DateTimePicker
        value={end}
        label='End'
        onChange={(newTime) => {
          if (newTime !== null && newTime.isAfter(start)) {
            setEnd(newTime);
            setDuration(newTime.diff(start));
            console.log(newTime.diff(start));
          }
        }} 
        viewRenderers={{
          hours: renderTimeViewClock,
          minutes: renderTimeViewClock,
          seconds: renderTimeViewClock,
        }}/>
      </LocalizationProvider>
      ) : null}

      <TextField variant='outlined' label='Location (optional)' value={location} onChange={(e) => {
        setLocation(e.target.value || undefined);
      }}/>

      <FormControlLabel control={<Checkbox checked={repeat} onChange={(e) => {
        setRepeat(e.target.checked);
      }}/>} label={'Recurring event'}/>

      { repeat ?
        (<RRuleEditor
          long={true}
          initialState={rrule || {type: 'date', dtstart: start}}
          onSubmit={(rruleData) => {
            setRRule(rruleData);
          }}
          onDelete={() => {
            setRRule(undefined);
          }}
        />) : null
      }

      <FormControlLabel control={<Checkbox checked={notify} onChange={(e) => {
        setNotify(e.target.checked);
      }}/>} label='Get notifications for the event'/>
      { notify ? 
        (<NotificationEditor 
          notification={notification}
          baseDate={start}
          onSave={(notif) => {
            setNotification(notif);
          }}
          onDelete={() => {
            setNotification(undefined);
          }}
        />) : null}

      <Button onClick={handleSave}>Save Event</Button>
      <Button onClick={props.onDelete}>Delete Event</Button>
      <Button onClick={props.onCancel}>Cancel Editing</Button>
    </Box>
  )
}