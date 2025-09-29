import React, { useState, useEffect } from 'react';
import { DateTimePicker, renderTimeViewClock } from '@mui/x-date-pickers';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import 'dayjs/locale/en-gb';
import { Dayjs } from 'dayjs';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { Box, Button } from '@mui/material';

function TimeMachineApp(){
    const [time, setTime] = useState<Dayjs | undefined>(undefined);

    useEffect(() => {
        window.timeMachine = time;
        console.log(window.timeMachine);
    }, [time])

    return(
        // Div per la selezione del datetime della time machine
        <Box>
            <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale='en-gb'>
                <DateTimePicker value={time || null} onChange={(newTime) => {
                    if (newTime !== undefined && newTime !== null) setTime(newTime.clone());
                }} viewRenderers={{
                    hours: renderTimeViewClock,
                    minutes: renderTimeViewClock,
                    seconds: renderTimeViewClock,
                }}/>
            </LocalizationProvider>
            {/* Button that sets the time machine to undefined, causing the rest of the app to use the real system time */}
            <Button variant='contained' onClick={() => {
                setTime(undefined);
            }}>Reset Time Machine</Button>
        </Box>
    )
}

export default TimeMachineApp;