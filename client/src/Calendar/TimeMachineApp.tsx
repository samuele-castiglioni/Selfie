import React, { useState, useEffect } from 'react';
import { DateTimePicker, renderTimeViewClock } from '@mui/x-date-pickers';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import 'dayjs/locale/en-gb'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';

function TimeMachineApp(){
    
    return(
        <div className='wrapper'>
            <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale='en-gb'>
                <DateTimePicker value={window.timeMachine} onChange={(newTime) => {
                    if (newTime !== undefined && newTime !== null) window.timeMachine = newTime;
                    console.log(window.timeMachine);
                }} viewRenderers={{
                    hours: renderTimeViewClock,
                    minutes: renderTimeViewClock,
                    seconds: renderTimeViewClock,
                }}/>
            </LocalizationProvider>

            <button onClick={() => {window.timeMachine = undefined}}>Reset Time Machine</button>
        </div>
    )
}

export default TimeMachineApp;