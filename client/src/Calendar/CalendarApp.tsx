import React, { useState, useEffect } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from "@fullcalendar/interaction";
import rrulePlugin from '@fullcalendar/rrule';
import ical from 'ical';
import { datetime, RRule, RRuleSet, rrulestr } from 'rrule';

import RRuleEditor, {RRuleEditorProps} from '../RRule/RRuleEditor';

import { CalendarEvent, EventProps } from './EventEditor';


function CalendarApp(){
  // 
  const [events, setEvents] = useState<Event[]>([])
  
  useEffect(() => {
    window.APIHost.get<Event[]>(`/api/users/:${42}/events`)
    .then((res) => {
      setEvents(res.data)
    })
    .catch((err) => {
      
    })
  }, []);

  const handleDateClick = (arg) => {
    
  }

  const handleEventClick = (arg) => {

  }

  return (
    <div className='wrapper'>
      <FullCalendar
        plugins={[
          dayGridPlugin, 
          interactionPlugin,
          rrulePlugin
        ]}
        events={{events}}
        initialView='dayGridMonth'
        editable={true}
        selectable={true}
        dateClick={handleDateClick}
        eventClick={handleEventClick}
      />
    </div>
  )
}

export default CalendarApp;