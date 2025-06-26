import React, { useState, useEffect } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import ical from 'ical';
import { datetime, RRule, RRuleSet, rrulestr } from 'rrule';


function CalendarApp(){
  // 
  const [events, setEvents] = useState<Event[]>([])
  
  useEffect(() => {
    window.APIHost.get<Event[]>(`/users/:${42}/events`)
    .then((res) => {
      setEvents(res.data)
    })
    .catch((err) => {
      
    })
  }, []);

  return (
    <div className='wrapper'>
      <FullCalendar
        plugins={[dayGridPlugin]}
        events={{events}}
      />
    </div>
  )
}

export default CalendarApp;