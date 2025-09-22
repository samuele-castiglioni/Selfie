import React, { useState, useEffect } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from "@fullcalendar/interaction";
import rrulePlugin from '@fullcalendar/rrule';
import ical from 'ical';
import { datetime, RRule, RRuleSet, rrulestr } from 'rrule';

import RRuleEditor, {RRuleEditorProps} from '../RRule/RRuleEditor';

import EventEditor, { CalendarEvent, EventProps } from './EventEditor';
import Box from '@mui/material/Box';


function CalendarApp(){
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
    <Box className='wrapper'>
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
    </Box>
  )
}

export default CalendarApp;
