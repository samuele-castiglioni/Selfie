import React, { useState, useEffect } from 'react';
import { DateTimePicker, renderTimeViewClock } from '@mui/x-date-pickers';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import 'dayjs/locale/en-gb';
import dayjs, { Dayjs } from 'dayjs';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { Box, Button } from '@mui/material';
import useUserProfile from '../Hooks/useUserProfile.ts';
import { useNavigate } from 'react-router-dom';

function TimeMachineApp(){
    const [time, setTime] = useState<Dayjs | undefined>(undefined);
    const {userData, loading, error} = useUserProfile();

    const syncTimeWithBackend = async (newTime : Dayjs | undefined) => {
        try{
            const payload = newTime ? { time: newTime.toISOString() } : { time: null };
            const response = await window.APIHost.put(`/api/users/${userData?.id}/time/`, payload);
        }catch(error){
        }
    }

    const fetchTimeFromBackend = async () => {
        try{
            const response = await window.APIHost.get(`/api/users/${userData?.id}/time/`);
            if (!response.data) return;
            if(response.data.time == null) return setTime(undefined);
            const newTime = dayjs(response.data.time);
            setTime(newTime);
        }catch(error){
        }
    }

    useEffect(() => {
        if(!userData?.id || error || loading) return;
        fetchTimeFromBackend();
    }, [userData?.id]);

    useEffect(() => {
        window.timeMachine = time;
        window.dispatchEvent(new CustomEvent('timeMachineChanged', {detail: {time: time}}));
    }, [time])

    // This div lets the user select the TimeMachine's datetime 
    return(
        <Box
          sx = {{ 
            width: 150, 
            margin: 0, 
            bgcolor: 'lightgray' 
          }}
        >
            <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale='en-gb'>
                <DateTimePicker 
                  sx = {{ 
                    bgcolor: 'lightgray'
                  }}
                  value={time || null} 
                  onChange={async (newTime) => {
                    if (newTime !== undefined && newTime !== null) {
                        setTime(newTime.clone());
                        await syncTimeWithBackend(newTime.clone());
                    };
                    
                }} 
                onAccept={async (newTime) => {
                    if (newTime !== undefined && newTime !== null) {
                        setTime(newTime.clone());
                        await syncTimeWithBackend(newTime.clone());
                    };
                }}
                viewRenderers={{
                    hours: renderTimeViewClock,
                    minutes: renderTimeViewClock,
                    seconds: renderTimeViewClock,
                }}/>
            </LocalizationProvider>
            {/* Button that sets the time machine to undefined, causing the rest of the app to use the real system time */}
            <Button 
              sx = {{ 
                bgcolor: 'lightgray'
              }}
              variant='contained' onClick={async() => {
                  setTime(undefined);
                  await syncTimeWithBackend(undefined);
              }}>Reset</Button>
        </Box>
    )
}

export default TimeMachineApp;
