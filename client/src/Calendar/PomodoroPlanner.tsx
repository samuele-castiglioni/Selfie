import { Box, Button } from "@mui/material";
import dayjs, { Dayjs } from "dayjs";
import utc from 'dayjs/plugin/utc';
import { useEffect, useRef, useState } from "react";
import NumberInput from "../Components/NumberInput.tsx";
import { DatePicker, DateTimePicker, LocalizationProvider, renderTimeViewClock } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { EventInput } from "@fullcalendar/core/index.js";
import pomodoro from "../../../api/models/pomodoro";

dayjs.extend(utc);

export type PomodoroProps = {
  pomodoro?: PomodoroPlan,
  date: Dayjs,
  onSave: (data: PomodoroPlan) => void,
  onDelete: () => void;
  onCancel: () => void;
}

export type PomodoroPlan = {
  id: string,
  study: number, 
  cycles: number, 
  rest: number, 
  date: Dayjs
}

export type DBPomodoro = {
  id?: string,
  cycles: number,
  studyTime: number,
  restTime: number,
  scheduled: string
}

export const toDBPomodoro = (pom: PomodoroPlan): DBPomodoro => {
  const p: DBPomodoro = {
    cycles: pom.cycles,
    studyTime: pom.study,
    restTime: pom.rest,
    scheduled: pom.date.utc().toISOString(),
    id: pom.id || undefined,
  }
  return p;
}

export const fromDBPomodoro = (pom: DBPomodoro): PomodoroPlan => {
  const p: PomodoroPlan = {
    id: pom.id || '',
    study: pom.studyTime,
    cycles: pom.cycles,
    rest: pom.restTime,
    date: dayjs(pom.scheduled)
  }
  return p;
}

export const pomToFullCalendar = (pom: PomodoroPlan): EventInput => {
  const e: EventInput = {
    id: pom.id,
    allDay: true,
    title: 'Pomodoro session',
    start: pom.date.toDate(),
    extendedProps: {
      pomodoro: true,
      cycles: pom.cycles,
      study: pom.study,
      rest: pom.rest,
    }
  }
  return e;
} 

export const savePomPlan = (data: PomodoroPlan) => {
    localStorage.setItem('pomodoroPlan', JSON.stringify(data));
}

export const getSkippedPom = () => {
  const stored = localStorage.getItem('skippedCycles');
  if (!stored) return undefined;

  const n = JSON.parse(stored);
  return n;
}

export default function PomodoroPlanner(props: PomodoroProps) {
  const [date, setDate] = useState<Dayjs | undefined>(props.pomodoro?.date || props.date);
  const [study, setStudy] = useState<number | undefined>(props.pomodoro?.study || 30);
  const [cycles, setCycles] = useState<number | undefined>(props.pomodoro?.cycles || 5);
  const [rest, setRest] = useState<number | undefined>(props.pomodoro?.rest || 5);

  useEffect(() => {
    localStorage.setItem('skippedCycles', JSON.stringify(undefined));
  }, []);

  return (
    <Box>
      <NumberInput label='Study time in minutes' default={study} min={1} onChange={(val, e) => {
        setStudy(val || undefined);
      }}/>
      <NumberInput label='Study cycles' default={cycles} min={1} onChange={(val, e) => {
        setCycles(val || undefined);
      }}/>
      <NumberInput label='Rest time in minutes' default={rest} min={1} onChange={(val, e) => {
        setRest(val || undefined);
      }}/>
      <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale='en-gb'>
        <DatePicker
          value={date}
          label='Date'
          onChange={(newTime) => {
            if (newTime !== null) {
              setDate(newTime);
            }
          }}
        />
      </LocalizationProvider>
      <Button variant="contained" onClick={() => {
        if (study === undefined || cycles === undefined || rest === undefined || date === undefined) {
          alert('Please input valid values');
          return;
        }
        props.onSave({study: study, cycles: cycles, rest: rest, date: date, id: props.pomodoro?.id || ''})
      }}>Save Pomodoro session</Button>
      <Button variant='contained' onClick={props.onDelete}>Remove Pomodoro session</Button>
      <Button onClick={props.onCancel}>Cancel Editing</Button>
    </Box>
  )

}
