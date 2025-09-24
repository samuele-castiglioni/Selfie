import React, { useState, useEffect } from 'react';
import { datetime, RRule, RRuleSet, rrulestr } from 'rrule';
import { DateTimePicker, renderTimeViewClock } from '@mui/x-date-pickers';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import 'dayjs/locale/en-gb'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs, { Dayjs } from 'dayjs';
import { Button, prop } from '@mdxeditor/editor';
import RRuleEditor, { RRuleData, rruletoString } from '../RRule/RRuleEditor';
import NotificationEditor, { NotificationData } from '../Notifications/NotificationEditor';

import Box from '@mui/material/Box';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import TextField from '@mui/material/TextField';
import { EventInput } from '@fullcalendar/core/index.js';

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

export type EventProps = {
  event?: CalendarEvent,
  date: Dayjs,
  activity?: boolean,
  onSave: (CalendarEvent) => void,
}

export const toFullCalendarEvent = (event: CalendarEvent) : EventInput => {
  const e: EventInput = {
    interactive: true,
    id: event.id,
    title: event.title,
    start: event.start.toDate(),
    end: event.end?.toDate(),
    allDay: !event.end && !event.activity,
    rrule: event.rrule ? rruletoString(event.rrule) : undefined,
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
  
  return dayjs(date);
}

export default function EventEditor (props : EventProps) {
  const [title, setTitle] = useState<string>(props.event?.title || '');
  const [start, setStart] = useState<Dayjs>(props.event?.start || defaultDateTime(props.date));
  const [end, setEnd] = useState<Dayjs | undefined>(props.event?.end);
  const [rrule, setRRule] = useState<RRuleData | undefined>(props.event?.rrule);
  const [notification, setNotification] = useState<NotificationData | undefined>(props.event?.notification);
  const [activity, setActivity] = useState<boolean>(props.event?.activity || props.activity || false);
  const [allDay, setAllDay] = useState<boolean>(props.event?.end ? false : !props.event?.activity);
  const [repeat, setRepeat] = useState<boolean>(rrule ? true : false);
  const [notify, setNotify] = useState<boolean>(notification ? true : false);

  const handleSave = () => {
    const event = {
      title: title,
      start: start,
      end: end,
      repeat: repeat ? rrule : undefined,
      notification: notify ? notification : undefined,
      activity: activity,
      id: props.event?.id || ''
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

  return (
    <Box>
      <TextField variant='outlined' label='Title' onChange={(e) => {
        setTitle(e.target.value);
      }}/>

      <FormControlLabel control={<Checkbox checked={allDay} onChange={(e) => {
        setAllDay(e.target.checked);
      }}/>} label='All day event'/>

      {/* Datetime picker for the start of the event */}
      <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale='en-gb'>
        <DateTimePicker 
        value={start} 
        onChange={(newTime) => {
          if (newTime !== null) setStart(newTime);
        }} 
        viewRenderers={{
          hours: renderTimeViewClock,
          minutes: renderTimeViewClock,
          seconds: renderTimeViewClock,
        }}/>
      </LocalizationProvider>
      
      {/* Datetime picker for end of event, only shown if this isn't an all day event */}
      {allDay ? (
      <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale='en-gb'>
        <DateTimePicker
        value={start}
        onChange={(newTime) => {
          if (newTime !== null) setEnd(newTime);
        }} 
        viewRenderers={{
          hours: renderTimeViewClock,
          minutes: renderTimeViewClock,
          seconds: renderTimeViewClock,
        }}/>
      </LocalizationProvider>
      ) : null}

      <FormControlLabel control={<Checkbox checked={repeat} onChange={(e) => {
        setRepeat(e.target.checked);
      }}/>} label={'Recurring event'}/>

      { repeat ?
        (<RRuleEditor
          long={true}
          initialState={rrule || {type: 'date', dtstart: start}}
          onSubmit={(rruleData, offset) => {
            setRRule(rruleData);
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
        />) : null}


      <Button onClick={handleSave}>Save Event</Button>
    </Box>
  )
}