import React, { useState, useEffect } from 'react';
import { datetime, RRule, RRuleSet, rrulestr } from 'rrule';
import { DateTimePicker, renderTimeViewClock } from '@mui/x-date-pickers';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import 'dayjs/locale/en-gb'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { Dayjs } from 'dayjs';
import { prop } from '@mdxeditor/editor';
import RRuleEditor, { RRuleData } from '../RRule/RRuleEditor';
import { NotificationData } from '../Notifications/NotificationEditor';

export type CalendarEvent = {
  start: Dayjs,
  title: string,
  end: Dayjs,
  id: string,
  allDay?: boolean,
  repeat?: RRuleData,
  notification?: NotificationData
}

export type EventProps = {
  event?: CalendarEvent
  date: Date
}

function EventEditor (props : EventProps) {

  // returns a "nice" time based on the clicked date
  const defaultDateTime = (date: Date) => {
    const today = new Date();
    if (date.getDate() === today.getDate() && date.getFullYear() === today.getFullYear() && date.getMonth() === today.getMonth()) {
      // if the date is today, set the time 1 hour ahead of the current time, between 9:00 and 20:00, 
      // rolling over to the next day if current time is over 20:00
      if (today.getHours() >= 20) {
        date.setHours(9);
        date.setDate(today.getDate()+1)
      }
      if (today.getHours()+1 < 9) date.setHours(9);
      else date.setHours(today.getHours()+1)
    }
    else date.setHours(9)
    date.setMinutes(0)
    date.setSeconds(0)
    date.setMilliseconds(0)
    
    return {start: new Dayjs(date), end: new Dayjs(date), id: "", title: ''}
  }

  const [eventData, setEventData] = useState<CalendarEvent>(props.event ? props.event : defaultDateTime(props.date));
  const [repeat, setRepeat] = useState<boolean>(eventData.repeat ? true : false)

  const handleSave = (arg) => {

  }

  return (
    <div className='wrapper'>
      <input 
        type='checkbox' 
        id='allDayCheck' 
        name='allDay'
        value={eventData.allDay ? 'true' : 'false'}
        onChange={(e) => {
          setEventData({...eventData, allDay: e.target.checked})
      }}/>
      <label for='allDayCheck'>All Day event</label>
      {/* Datetime picker for the start of the event */}
      <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale='en-gb'>
        <DateTimePicker 
        value={eventData.start} 
        onChange={(newTime) => {
          if (newTime !== null) setEventData({...eventData, start: newTime})
        }} 
        viewRenderers={{
          hours: renderTimeViewClock,
          minutes: renderTimeViewClock,
          seconds: renderTimeViewClock,
        }}/>
      </LocalizationProvider>
      
      {/* Datetime picker for end of event, only shown if this isn't an all day event */}
      {eventData.allDay ? (
      <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale='en-gb'>
        <DateTimePicker
        value={eventData.start}
        onChange={(newTime) => {
          if (newTime !== null) setEventData({...eventData, start: newTime})
        }} 
        viewRenderers={{
          hours: renderTimeViewClock,
          minutes: renderTimeViewClock,
          seconds: renderTimeViewClock,
        }}/>
      </LocalizationProvider>
      ) : null}

      <input 
        type='checkbox' 
        id='repeatCheck' 
        name='repeat' 
        value = {repeat ? 'true' : 'false'}
      />
      <label for='repeatCheck'>Recurring Event</label>

      { repeat ?
        (<RRuleEditor
        
        />) : null
      }


      <button onClick={handleSave}>Save Event</button>
    </div>
  )
}