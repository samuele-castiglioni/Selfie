import React, { useState, useEffect } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';



function CalendarApp(){
  // 
  const [events, setEvents] = useState([])

  useEffect(() => {
    window.APIHost.get(`/users/:userID/events`)
    .then((res) => {
      
    })
      
  }, [])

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