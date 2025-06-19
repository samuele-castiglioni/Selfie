import React, { useState, useEffect } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';



function CalendarApp(){
  // 
  const [events, setEvents] = useState<Event[]>([])

  
  useEffect(() => {
    
    /*
    window.APIHost.get<Event[]>(`/users/:${}/events`)
    .then((res) => {
      setEvents(res.data)
    })
    .catch((err) => {
      
    })
      */
  }, []);

  return (
    <div className='wrapper'>
      <FullCalendar
        plugins={[dayGridPlugin]}
        events={[{title: 'Meeting', start: new Date('2025-06-19T10'), end: new Date('2025-06-19T12'), editable: true, location: 'here'}]}
      />
    </div>
  )
}

export default CalendarApp;