import React, { useState, useEffect, useRef, useMemo } from 'react';
import { datetime, Frequency, RRule, RRuleSet, rrulestr, Weekday } from 'rrule';
import { DateTimePicker, renderTimeViewClock } from '@mui/x-date-pickers';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import 'dayjs/locale/en-gb'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs, { Dayjs } from 'dayjs';
import utc from 'dayjs/plugin/utc';
import NumberInput from '../Components/NumberInput.tsx';

import Box from '@mui/material/Box';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';

import HighlightOffIcon from '@mui/icons-material/HighlightOff';
import FormLabel from '@mui/material/FormLabel';
import Button from '@mui/material/Button';
import { ParsedOptions } from 'rrule/dist/esm/types';

dayjs.extend(utc);

export type RRuleEditorProps = {
  // include frequencies longer than and including Daily if true, combine Hourly and Minutely if false
  long: boolean,
  // undefined if dtstart is not relative to anything, otherwise set it to the amount of time that dtstart is set back relative to the relative date
  offset?: {days: number, hours: number, minutes: number},
  // default state for the rrule in the Editor (either a full RRule or a start date)
  initialState: RRuleData | {type: 'date', dtstart: Dayjs},

  onSubmit: (rruleData: RRuleData, offset?: {days: number, hours: number, minutes: number}) => void;

  onDelete: () => void;
}

export type RRuleData = {
  type: 'fullData',
  freq: Frequency,
  interval: number,
  dtstart: Dayjs,
  until?: Dayjs,
  count?: number,
  byweekday?: Weekday[],
  bymonthday?: number[],
  bymonth?: number[],
}

export const rruletoString = (rruleData: RRuleData) : string => {
  const rrule = new RRule({
    freq: rruleData.freq,
    interval: rruleData.interval,
    dtstart: rruleData.dtstart.utc().toDate(),
    until: rruleData.until?.utc().toDate(),
    count: rruleData.count,
    byweekday: rruleData.byweekday?.slice(),
    bymonthday: rruleData.bymonthday?.slice(),
    bymonth: rruleData.bymonth?.slice()
  });
  return rrule.toString();
}

export const rrulefromString = (str : string) : RRuleData | undefined => {
  let rrule: ParsedOptions;
  try{
    rrule = RRule.fromString(str).options;
    console.log(rrule);
  } catch (e) {
    return undefined;
  }
  let byweekday: Weekday[] = [];
  if (rrule.bynweekday) {
    rrule.bynweekday.forEach(([day, n]) => {
      byweekday.push(new Weekday(day, n));
    })
  } 
  if (rrule.byweekday) {
    rrule.byweekday.forEach((day) => {
      byweekday.push(new Weekday(day));
    })
  }
  let bymonthday: number[] = [];
  if (rrule.bymonthday) {
    rrule.bymonthday.forEach((day) => {
      bymonthday.push(day);
    })
    bymonthday.sort((a, b) => a-b);
  }
  if (rrule.bynmonthday) {
    rrule.bynmonthday.forEach((day) => {
      bymonthday.push(day);
    })
  }
  byweekday.sort(weekDaySort);
  const rruleData : RRuleData = {
    type: "fullData",
    freq: rrule.freq,
    interval: rrule.interval,
    dtstart: dayjs(rrule.dtstart),
    until: rrule.until ? dayjs(rrule.until) : undefined,
    count: rrule.count || undefined,
    byweekday: byweekday.length === 0 ? undefined : byweekday.slice(),
    bymonthday: bymonthday.length === 0 ? undefined : bymonthday.slice(),
    bymonth: rrule.bymonth && rrule.bymonth.length === 0 ? undefined : rrule.bymonth?.slice(),
  }
  return rruleData;
} 

enum EndType {
  NONE,
  DATE,
  COUNT
}

enum RepetitionType {
  DAYS,
  WEEKDAYS
}

// Returns index to splice k into in order to keep the array ordered 
export const binarySearch = (arr: number[], l: number, r: number, k: number):[number, boolean] => {
  if (l > r) {
    if (r < 0) return [0, false];
    return arr[r] < k ? [l, false] : [r, false];
  }
  var m = Math.floor((l+r)/2);

  if (arr[m] > k) return binarySearch(arr, l, m-1, k);
  if (arr[m] < k) return binarySearch(arr, m+1, r, k);

  return [m, true];
}

export const addDay = (day: number, days: number[]) : [number[], boolean] => {
  const [i, exact] = binarySearch(days, 0, days.length-1, day);
  const days2 = days.slice();
  if (!exact) days2.splice(i, 0, day);
  return [days2, !exact];
}

export const removeDay = (day: number, days: number[]) : [number[], boolean] => {
  const [i, exact] = binarySearch(days, 0, days.length-1, day);
  const days2 = days.slice();
  if (exact) days2.splice(i, 1);
  return [days2, exact];
}

// n is a number where the units represent the day of the week (Monday=1), the tens the instance number within a month (13=first wednesday),
// and the others the month number in the year (1035=the third friday of October), 0 if not relevant
export const getMonthWeekDayData = (n: number) : [number, number, number] => {
  var month = Math.floor(n / 100);
  if (month < 0) month = 0;
  else if (month > 12) month = 12;
  var week = Math.floor((n % 100) / 10);
  if (week < 0) week = 0;
  else if (week > 5) week = 5;
  var day = n % 10;
  if (day < 0) day = 0;
  else if (day > 7) day = 7; 
  return [month, week, day];
}

export const getMonthString = (month: number) => {
  const monthString = month === 0 ? 'January' :
                      month === 1 ? 'February' :
                      month === 2 ? 'March' :
                      month === 3 ? 'April' :
                      month === 4 ? 'May' :
                      month === 5 ? 'June' :
                      month === 6 ? 'July' :
                      month === 7 ? 'August' :
                      month === 8 ? 'September' :
                      month === 9 ? 'October' :
                      month === 10 ? 'November' :
                      'December;'
  return monthString;
}

export const getDayString = (day: number) => {
  const dayString = day === 0 ? 'Monday' :
                    day === 1 ? 'Tuesday' :
                    day === 2 ? 'Wednesday' :
                    day === 3 ? 'Thursday' :
                    day === 4 ? 'Friday' :
                    day === 5 ? 'Saturday' :
                    'Sunday';
  return dayString;
}

export const getMonthWeekDayStrings = (month: number, week: number, day: number) : [string, string, string] => {
  const monthString = month === 0 ? '' :
                      month === 1 ? 'January' :
                      month === 2 ? 'February' :
                      month === 3 ? 'March' :
                      month === 4 ? 'April' :
                      month === 5 ? 'May' :
                      month === 6 ? 'June' :
                      month === 7 ? 'July' :
                      month === 8 ? 'August' :
                      month === 9 ? 'September' :
                      month === 10 ? 'October' :
                      month === 11 ? 'November' :
                      'December;'
  const weekString = week === 0 ? '' :
                    week === 1 ? 'first' : 
                    week === 2 ? 'second' :
                    week === 3 ? 'third' :
                    week === 4 ? 'fourth' :
                    'last';
  const dayString = day === 0 ? '' :
                    day === 1 ? 'Monday' :
                    day === 2 ? 'Tuesday' :
                    day === 3 ? 'Wednesday' :
                    day === 4 ? 'Thursday' :
                    day === 5 ? 'Friday' :
                    day === 6 ? 'Saturday' :
                    'Sunday';
  return [monthString, weekString, dayString];
}

// month must be between 0 and 12, week between 1 and 5, day between 1 and 7
export const getMonthWeekDayCode = (month: number, week: number, day: number) : number => {
  if (month >= 0 && month <= 12 && week >= 0 && week <=5 && day >= 0 && day <= 7) return (month*100+week*10+day);
  return 0;
}

export const getYearDayData = (code: number) : [number, number] => {
  const month = code / 100 < 0 ? 0 :
                code / 100 > 12 ? 12 :
                Math.floor(code / 100);
  const day = code % 100 < 0 ? 0 : 
              month === 2 && code % 100 > 29 ? 29 :
              (month === 4 || month === 6 || month === 9 || month === 11) && code % 100 > 30 ? 30 :
              code % 100 > 31 ? 31 :
              code % 100;
  return [month, day];
}

export const getYearDayStrings = (month: number, day: number) : [string, string] => {
  const monthString = month === 0 ? '' :
                      month === 1 ? 'January' :
                      month === 2 ? 'February' :
                      month === 3 ? 'March' :
                      month === 4 ? 'April' :
                      month === 5 ? 'May' :
                      month === 6 ? 'June' :
                      month === 7 ? 'July' :
                      month === 8 ? 'August' :
                      month === 9 ? 'September' :
                      month === 10 ? 'October' :
                      month === 11 ? 'November' :
                      'December;';
  return [monthString, day.toString()];
}

export const getYearDayCode = (month: number, day: number) : number => {
  if (month >= 0 && month <= 12 && day >= 0 && day <= 31) return (month*100+day);
  return 0;
}

export const weekDaySort = (a: Weekday, b:Weekday) => {
  if (a.n && b.n && a.n !== b.n) {
    if (a.n === -1) return 1;
    if (b.n === -1) return -1;
    return (a.n - b.n);
  }
  else {
    if (a.n) return 1;
    if (b.n) return -1;
    return (a.weekday - b.weekday);
  }
}

function RRuleEditor(props: RRuleEditorProps){

  // Tempo di inizio della ripetizione
  const [dtStart, setDtStart] = useState<Dayjs>(props.initialState.dtstart);
  const [offset, setOffset] = useState<{days: number, hours: number, minutes: number} | undefined>(props.offset);
  const baseDateRef = useRef(() => {
    return offset ? 
            dtStart.clone().add(offset.days, 'day').add(offset.hours, 'hour').add(offset.minutes, 'minute') : 
            dtStart.clone();
  }) 
  const baseDate = useMemo(() => {
    return baseDateRef.current();
  }, [])

  const [endType, setEndType] = useState<EndType>((() => {
    if (props.initialState.type === 'fullData') {
      if (props.initialState.count !== undefined) return EndType.COUNT;
      else if (props.initialState.until !== undefined) return EndType.DATE;
      else return EndType.NONE;
    } 
    else return EndType.NONE;
  })());
  const [until, setUntil] = useState<Dayjs | undefined>(props.initialState.type === 'fullData' ? props.initialState.until : undefined);
  const [count, setCount] = useState<number | undefined>(props.initialState.type === 'fullData' ? props.initialState.count : undefined);

  const [frequency, setFrequency] = useState<Frequency | undefined>(props.initialState.type === 'fullData' ? !props.long ? Frequency.MINUTELY : props.initialState.freq : undefined);
  const [interval, setInterval] = useState<number>(props.initialState.type === 'fullData' ? props.initialState.interval : 1);

  const [minutes, setMinutes] = useState<number>(props.initialState.type === 'fullData' && !props.long ? interval % 60 : 0);
  const [hours, setHours] = useState<number>(props.initialState.type === 'fullData' && !props.long ? Math.floor(interval / 60) : 0);
  const [weekNo, setWeekNo] = useState<number | undefined>(undefined);
  const [weekDay, setWeekDay] = useState<Weekday | undefined>(undefined);
  const [byweekday, setByweekday] = useState<Weekday[]>(props.initialState.type === 'fullData' ? props.initialState.byweekday || [] : []);
  const [repetitionType, setRepetitionType] = useState<RepetitionType | undefined>((() => {
    if (props.initialState.type !== 'fullData') return undefined;
    if (props.initialState.freq === Frequency.MONTHLY) {
      if (props.initialState.bymonthday !== undefined) return RepetitionType.DAYS;
      else if (props.initialState.byweekday !== undefined) return RepetitionType.WEEKDAYS;
      else return undefined;
    } 
    else if (props.initialState.freq === Frequency.YEARLY) {
      if (props.initialState.bymonthday !== undefined) return RepetitionType.DAYS;
      else if (props.initialState.byweekday !== undefined) return RepetitionType.WEEKDAYS;
      else return undefined;
    }
    else return undefined;
  })());
  const [monthDay, setMonthDay] = useState<number | undefined>(undefined);
  const [bymonthday, setBymonthday] = useState<number[]>(props.initialState.type === 'fullData' ? props.initialState.bymonthday || [] : []);
  const [month, setMonth] = useState<number | undefined>(undefined);
  const [bymonth, setBymonth] = useState<number[]>(props.initialState.type === 'fullData' ? props.initialState.bymonth || [] : []);


  useEffect(() => {
    if (offset === undefined) return;
    setDtStart(baseDate.subtract(offset.days, 'day')
                      .subtract(offset.hours, 'hour')
                      .subtract(offset.minutes, 'minute')
    );
    console.log('offset');
  }, [offset]);

  useEffect(() => {
    if (weekDay === undefined || weekNo === undefined) return;
    const n = weekNo === 0 ? undefined : weekNo;
    const tmp = new Weekday(weekDay.weekday, n);
    setWeekDay(wkday => tmp);
    console.log('weekday');
  }, [weekNo])


  return (
    <Box>
        {offset !== undefined ? 
        <Box>
          <Box>Start early by</Box>
          <NumberInput default={offset.days} label='Days' min={0} onChange={(val, e) => {
            setOffset({...offset, days: val || 0});
          }}/>
          <NumberInput default={offset.hours} label='Hours' min={0} max={23} onChange={(val, e) => {
            setOffset({...offset, hours: val || 0});
          }}/>
          <NumberInput default={offset.minutes} label='Minutes' min={0} max={59} onChange={(val, e) => {
            setOffset({...offset, minutes: val || 0});
          }}/>
        </Box>
        :
        <Box>
          {/* Datetime picker for the start of the repetition, in local time */}
          <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale='en-gb'>
            <DateTimePicker
            value={dtStart}
            onChange={(newTime) => {
              if (newTime !== null) setDtStart(newTime);
            }}
            viewRenderers={{
              hours: renderTimeViewClock,
              minutes: renderTimeViewClock,
              seconds: renderTimeViewClock,
            }}/>
          </LocalizationProvider>
        </Box>
        }
        
        <Box>
          {/* Frequency selector */}
          {props.long ? (<Box>
            <InputLabel id='frequencySelectLabel'>Frequency</InputLabel>
            <Select labelId='frequencySelectLabel' id='frequencySelect' value={frequency} label='Frequency' onChange={(e) => {
              setFrequency(e.target.value);
              setInterval(1);
              setBymonth([]);
              setBymonthday([]);
              setByweekday([]);
              setRepetitionType(undefined);
            }}>      
              <MenuItem value={RRule.YEARLY}>Yearly</MenuItem>
              <MenuItem value={RRule.MONTHLY}>Monthly</MenuItem>
              <MenuItem value={RRule.WEEKLY}>Weekly</MenuItem>
              <MenuItem value={RRule.DAILY}>Daily</MenuItem>
            </Select>
          </Box>) : null}
          
          {/* Various interval pickers, specific to each option given to the user */}
          {frequency === RRule.YEARLY ? (<Box>
            <NumberInput default={interval} label='Years between repetitions' min={1} onChange={(val, e) => {
              setInterval(val || 1);
            }}/>

            <RadioGroup aria-label='Choice of year repetition type' defaultValue={repetitionType}>
              <FormControlLabel value={RepetitionType.DAYS} control={<Radio onChange={(e) => {
                if (e.target.checked) setRepetitionType(RepetitionType.DAYS);
              }}/>} label='On the given days of the year' />
              {repetitionType === RepetitionType.DAYS ? (<Box>
                <Box>
                  <Select value={monthDay} onChange={(e) => {
                    setMonthDay(e.target.value)
                  }}>
                    <MenuItem value={0}>every day</MenuItem>
                    <MenuItem value={1}>the 1st</MenuItem>
                    <MenuItem value={2}>the 2nd</MenuItem>
                    <MenuItem value={3}>the 3rd</MenuItem>
                    <MenuItem value={4}>the 4th</MenuItem>
                    <MenuItem value={5}>the 5th</MenuItem>
                    <MenuItem value={6}>the 6th</MenuItem>
                    <MenuItem value={7}>the 7th</MenuItem>
                    <MenuItem value={8}>the 8th</MenuItem>
                    <MenuItem value={9}>the 9th</MenuItem>
                    <MenuItem value={10}>the 10th</MenuItem>
                    <MenuItem value={11}>the 11th</MenuItem>
                    <MenuItem value={12}>the 12th</MenuItem>
                    <MenuItem value={13}>the 13th</MenuItem>
                    <MenuItem value={14}>the 14th</MenuItem>
                    <MenuItem value={15}>the 15th</MenuItem>
                    <MenuItem value={16}>the 16th</MenuItem>
                    <MenuItem value={17}>the 17th</MenuItem>
                    <MenuItem value={18}>the 18th</MenuItem>
                    <MenuItem value={19}>the 19th</MenuItem>
                    <MenuItem value={20}>the 20th</MenuItem>
                    <MenuItem value={21}>the 21st</MenuItem>
                    <MenuItem value={22}>the 22nd</MenuItem>
                    <MenuItem value={23}>the 23rd</MenuItem>
                    <MenuItem value={24}>the 24th</MenuItem>
                    <MenuItem value={25}>the 25th</MenuItem>
                    <MenuItem value={26}>the 26th</MenuItem>
                    <MenuItem value={27}>the 27th</MenuItem>
                    <MenuItem value={28}>the 28th</MenuItem>
                    <MenuItem value={29}>the 29th</MenuItem>
                    <MenuItem value={30}>the 30th</MenuItem>
                    <MenuItem value={31}>the 31st</MenuItem>
                    <MenuItem value={-1}>the last day</MenuItem>
                  </Select>
                  <Button variant='contained' onClick={() => {
                    if (monthDay === undefined) return;
                    if (monthDay === 0) {
                      setBymonthday([1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31]);
                      return;
                    }
                    let tmp = bymonthday.slice();
                    if (!tmp.some((day) => {
                      return day === monthDay;
                    })) {
                      tmp.push(monthDay);
                      tmp.sort((a, b) => {
                        if (a === b) return 0;
                        if (a === -1) return 1;
                        if (b === -1) return -1;
                        return a-b;
                      })
                      setBymonthday(tmp);
                    }
                  }}>
                    Add day of the month
                  </Button>
                  <Box>of </Box>
                  <Select value={month} onChange={(e) => {
                    setMonth(e.target.value);
                  }}>
                    <MenuItem value={12}>every month</MenuItem>
                    <MenuItem value={0}>January</MenuItem>
                    <MenuItem value={1}>February</MenuItem>
                    <MenuItem value={2}>March</MenuItem>
                    <MenuItem value={3}>April</MenuItem>
                    <MenuItem value={4}>May</MenuItem>
                    <MenuItem value={5}>June</MenuItem>
                    <MenuItem value={6}>July</MenuItem>
                    <MenuItem value={7}>August</MenuItem>
                    <MenuItem value={8}>September</MenuItem>
                    <MenuItem value={9}>October</MenuItem>
                    <MenuItem value={10}>November</MenuItem>
                    <MenuItem value={11}>December</MenuItem>
                  </Select>
                  <Button variant='contained' onClick={() => {
                    if (month === undefined) return;
                    if (month === 12) {
                      setBymonth([0,1,2,3,4,5,6,7,8,9,10,11]);
                      return;
                    }
                    const [months, mod] = addDay(month, bymonth.slice());
                    if (mod) setBymonth(months);
                  }}>
                    Add month
                  </Button>
                  <Box>
                    <Box>On</Box>
                    <List>
                      {bymonthday.map((day, i) => {
                        const suffix = day%10 === 1 && Math.floor(day/10) !== 1 ? 'st' :
                                      day%10 === 2 && Math.floor(day/10) !== 1 ? 'nd' :
                                      day%10 === 3 && Math.floor(day/10) !== 1 ? 'rd' :
                                      day === -1 ? '' :
                                      'th';
                                      
                        return (<ListItem disablePadding>
                          <ListItemButton onClick={() => {
                            const [days, modified] = removeDay(day, bymonthday.slice());
                            if (modified) setBymonthday(days);
                          }}>
                            <ListItemText primary={`The ${day === -1 ? 'last' : day}${suffix}`}/>
                            <ListItemIcon>
                              <HighlightOffIcon/>
                            </ListItemIcon>
                          </ListItemButton>
                        </ListItem>);
                      })}
                    </List>
                  </Box>
                  <Box>
                    <Box>of</Box>
                    <List>
                      {bymonth.map((mon, i) => {
                        return (<ListItem disablePadding>
                          <ListItemButton onClick={() => {
                            const [months, modified] = removeDay(mon, bymonth.slice());
                            if (modified) setBymonth(months);
                          }}>
                            <ListItemText primary={`${getMonthString(mon)}`}/>
                            <ListItemIcon>
                              <HighlightOffIcon/>
                            </ListItemIcon>
                          </ListItemButton>
                        </ListItem>);
                      })}
                    </List>
                  </Box>
                </Box>
              </Box>) : null}
              <FormControlLabel value={RepetitionType.WEEKDAYS} control={<Radio onChange={(e) => {
                if (e.target.checked) setRepetitionType(RepetitionType.WEEKDAYS);
              }}/>} label='On the given weekdays of the year' />
              {repetitionType === RepetitionType.WEEKDAYS ? (<Box>
              <Box>
                <Box>On </Box>
                <Select value={weekNo} onChange={(e) => {
                  setWeekNo(e.target.value)
                }}>
                  <MenuItem value={0}>every </MenuItem>
                  <MenuItem value={1}>the first </MenuItem>
                  <MenuItem value={2}>the second </MenuItem>
                  <MenuItem value={3}>the third </MenuItem>
                  <MenuItem value={4}>the fourth </MenuItem>
                  <MenuItem value={-1}>the last </MenuItem>
                </Select>
                <Select value={weekDay?.weekday} onChange={(e) => {
                  const tmp = new Weekday(e.target.value, weekNo === 0 ? undefined : weekNo);
                  setWeekDay(tmp);
                }}>
                  <MenuItem value={0}>Monday</MenuItem>
                  <MenuItem value={1}>Tuesday</MenuItem>
                  <MenuItem value={2}>Wednesday</MenuItem>
                  <MenuItem value={3}>Thursday</MenuItem>
                  <MenuItem value={4}>Friday</MenuItem>
                  <MenuItem value={5}>Saturday</MenuItem>
                  <MenuItem value={6}>Sunday</MenuItem>
                </Select>
                <Button variant='contained' onClick={() => {
                  if (weekDay === undefined || weekNo === undefined) return;
                  let tmp = byweekday.slice();
                  if (weekNo === 0) {
                    tmp = tmp.filter((day) => {
                      return weekDay.weekday !== day.weekday;
                    })
                  } 
                  if (!tmp.some((day) => {
                    return (weekDay.weekday === day.weekday && (weekDay.n === undefined || day.n === undefined || weekDay.n === day.n));
                  })) {
                    tmp.push(weekDay);
                    tmp.sort(weekDaySort);
                    setByweekday(tmp);
                  }
                }}>
                  Add weekday of month
                </Button>
                <Box>of</Box>
                <Select value={month} onChange={(e) => {
                  setMonth(e.target.value);
                }}>
                  <MenuItem value={12}>every month</MenuItem>
                  <MenuItem value={0}>January</MenuItem>
                  <MenuItem value={1}>February</MenuItem>
                  <MenuItem value={2}>March</MenuItem>
                  <MenuItem value={3}>April</MenuItem>
                  <MenuItem value={4}>May</MenuItem>
                  <MenuItem value={5}>June</MenuItem>
                  <MenuItem value={6}>July</MenuItem>
                  <MenuItem value={7}>August</MenuItem>
                  <MenuItem value={8}>September</MenuItem>
                  <MenuItem value={9}>October</MenuItem>
                  <MenuItem value={10}>November</MenuItem>
                  <MenuItem value={11}>December</MenuItem>
                </Select>
                <Button variant='contained' onClick={() => {
                  if (month === undefined) return;
                  if (month === 12) {
                    setBymonth([0,1,2,3,4,5,6,7,8,9,10,11]);
                    return;
                  }
                  const [months, mod] = addDay(month, bymonth.slice());
                  if (mod) setBymonth(months);
                }}>
                  Add month
                </Button>
              </Box>
              <Box>
                <Box>
                  <Box>On</Box>
                  <List>
                    {byweekday.map((day, i) => {
                      let str: string;
                      if (day.n === undefined){
                        str = `every ${getDayString(day.weekday)}`;
                      }
                      else {
                        const suffix = day.n === 1 ? 'st' :
                                      day.n === 2 ? 'nd' :
                                      day.n === 3 ? 'rd' :
                                      day.n === -1 ? '' :
                                      'th';
                        str = `the ${day.n === -1 ? 'last' : day.n}${suffix} ${getDayString(day.weekday)}`;
                      }
                      
                      return (<ListItem disablePadding>
                        <ListItemButton onClick={() => {
                          let tmp = byweekday.slice();
                          tmp.splice(tmp.findIndex((wday) => {
                            return wday.equals(day);
                          }), 1);
                          setByweekday(tmp);
                        }}>
                          <ListItemText primary={str}/>
                          <ListItemIcon>
                            <HighlightOffIcon/>
                          </ListItemIcon>
                        </ListItemButton>
                      </ListItem>);
                    })}
                  </List>
                </Box>
                <Box>
                  <Box>of</Box>
                  <List>
                    {bymonth.map((mon, i) => {
                      return (<ListItem disablePadding>
                        <ListItemButton onClick={() => {
                          const [months, modified] = removeDay(mon, bymonth.slice());
                          if (modified) setBymonth(months);
                        }}>
                          <ListItemText primary={`${getMonthString(mon)}`}/>
                          <ListItemIcon>
                            <HighlightOffIcon/>
                          </ListItemIcon>
                        </ListItemButton>
                      </ListItem>);
                    })}
                  </List>
                </Box>
              </Box>
              </Box>) : null}
            </RadioGroup>
          </Box>) : null}

          {frequency === RRule.MONTHLY ? (<Box>
            <NumberInput default={interval} label='Months between repetitions' min={1} onChange={(val, e) => {
              setInterval(val || 1);
            }}/>
            
            <RadioGroup aria-label='Choice of month repetition type' id='monthRepetitionChoice' defaultValue={repetitionType}>
              <FormControlLabel value={RepetitionType.DAYS} control={<Radio onChange={(e) => {
                if (e.target.checked) setRepetitionType(RepetitionType.DAYS);
              }}/>} label='On the given days of the month'/>
              {repetitionType === RepetitionType.DAYS ? (<Box>
                <Select value={monthDay} onChange={(e) => {
                  setMonthDay(e.target.value)
                }}>
                  <MenuItem value={0}>every day</MenuItem>
                  <MenuItem value={1}>the 1st</MenuItem>
                  <MenuItem value={2}>the 2nd</MenuItem>
                  <MenuItem value={3}>the 3rd</MenuItem>
                  <MenuItem value={4}>the 4th</MenuItem>
                  <MenuItem value={5}>the 5th</MenuItem>
                  <MenuItem value={6}>the 6th</MenuItem>
                  <MenuItem value={7}>the 7th</MenuItem>
                  <MenuItem value={8}>the 8th</MenuItem>
                  <MenuItem value={9}>the 9th</MenuItem>
                  <MenuItem value={10}>the 10th</MenuItem>
                  <MenuItem value={11}>the 11th</MenuItem>
                  <MenuItem value={12}>the 12th</MenuItem>
                  <MenuItem value={13}>the 13th</MenuItem>
                  <MenuItem value={14}>the 14th</MenuItem>
                  <MenuItem value={15}>the 15th</MenuItem>
                  <MenuItem value={16}>the 16th</MenuItem>
                  <MenuItem value={17}>the 17th</MenuItem>
                  <MenuItem value={18}>the 18th</MenuItem>
                  <MenuItem value={19}>the 19th</MenuItem>
                  <MenuItem value={20}>the 20th</MenuItem>
                  <MenuItem value={21}>the 21st</MenuItem>
                  <MenuItem value={22}>the 22nd</MenuItem>
                  <MenuItem value={23}>the 23rd</MenuItem>
                  <MenuItem value={24}>the 24th</MenuItem>
                  <MenuItem value={25}>the 25th</MenuItem>
                  <MenuItem value={26}>the 26th</MenuItem>
                  <MenuItem value={27}>the 27th</MenuItem>
                  <MenuItem value={28}>the 28th</MenuItem>
                  <MenuItem value={29}>the 29th</MenuItem>
                  <MenuItem value={30}>the 30th</MenuItem>
                  <MenuItem value={31}>the 31st</MenuItem>
                  <MenuItem value={-1}>the last day</MenuItem>
                </Select>
                <Button variant='contained' onClick={() => {
                  if (monthDay === undefined) return;
                  if (monthDay === 0) {
                    setBymonthday([1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31]);
                    return;
                  }
                  let tmp = bymonthday.slice();
                  if (!tmp.some((day) => {
                    return day === monthDay;
                  })) {
                    tmp.push(monthDay);
                    tmp.sort((a, b) => {
                      if (a === b) return 0;
                      if (a === -1) return 1;
                      if (b === -1) return -1;
                      return a-b;
                    })
                    setBymonthday(tmp);
                  }
                }}>
                  Add day
                </Button>
                <Box>
                  <Box>On</Box>
                  <List>
                    {bymonthday.map((day, i) => {
                      const suffix = day%10 === 1 && Math.floor(day/10) !== 1 ? 'st' :
                                    day%10 === 2 && Math.floor(day/10) !== 1 ? 'nd' :
                                    day%10 === 3 && Math.floor(day/10) !== 1 ? 'rd' :
                                    day === -1 ? '' :
                                    'th';
                                    
                      return (<ListItem disablePadding>
                        <ListItemButton onClick={() => {
                          const [days, modified] = removeDay(day, bymonthday.slice());
                          if (modified) setBymonthday(days);
                        }}>
                          <ListItemText primary={`The ${day === -1 ? 'last' : day}${suffix}`}/>
                          <ListItemIcon>
                            <HighlightOffIcon/>
                          </ListItemIcon>
                        </ListItemButton>
                      </ListItem>);
                    })}
                  </List>
                </Box>
              </Box>) : null}

              <FormControlLabel value={RepetitionType.WEEKDAYS} control={<Radio onChange={(e) => {
                if (e.target.checked) setRepetitionType(RepetitionType.WEEKDAYS);
              }}/>} label='On given weekdays'/>
              
              {repetitionType === RepetitionType.WEEKDAYS ? (<Box>
              <Box>
                <Box>On </Box>
                <Select value={weekNo} onChange={(e) => {
                  setWeekNo(e.target.value);
                }}>
                  <MenuItem value={0}>every </MenuItem>
                  <MenuItem value={1}>the first </MenuItem>
                  <MenuItem value={2}>the second </MenuItem>
                  <MenuItem value={3}>the third </MenuItem>
                  <MenuItem value={4}>the fourth </MenuItem>
                  <MenuItem value={-1}>the last </MenuItem>
                </Select>
                <Select value={weekDay?.weekday} onChange={(e) => {
                  const tmp = new Weekday(e.target.value, weekNo === 0 ? undefined : weekNo);
                  setWeekDay(tmp);
                }}>
                  <MenuItem value={0}>Monday</MenuItem>
                  <MenuItem value={1}>Tuesday</MenuItem>
                  <MenuItem value={2}>Wednesday</MenuItem>
                  <MenuItem value={3}>Thursday</MenuItem>
                  <MenuItem value={4}>Friday</MenuItem>
                  <MenuItem value={5}>Saturday</MenuItem>
                  <MenuItem value={6}>Sunday</MenuItem>
                </Select>
                <Button onClick={() => {
                  if (weekDay === undefined || weekNo === undefined) return;
                  let tmp = byweekday.slice();
                  if (weekNo === 0) {
                    tmp = tmp.filter((day) => {
                      return weekDay.weekday !== day.weekday;
                    })
                  }
                  if (!tmp.some((day) => {
                    return (weekDay.weekday === day.weekday && (weekDay.n === undefined || day.n === undefined || weekDay.n === day.n));
                  })) {
                    tmp.push(weekDay);
                    tmp.sort(weekDaySort);
                    setByweekday(tmp);
                  }
                }}>
                  Add weekday
                </Button>
              </Box>
              <List>
                {byweekday.map((day, i) => {
                  let str: string;
                  if (day.n === undefined){
                    str = `On every ${getDayString(day.weekday)}`;
                  }
                  else {
                    const suffix = day.n === 1 ? 'st' :
                                  day.n === 2 ? 'nd' :
                                  day.n === 3 ? 'rd' :
                                  day.n === -1 ? '' :
                                  'th';
                    str = `On the ${day.n === -1 ? 'last' : day.n}${suffix} ${getDayString(day.weekday)}`;
                  }
                  
                  return (<ListItem disablePadding>
                    <ListItemButton onClick={() => {
                      let tmp = byweekday.slice();
                      tmp.splice(tmp.findIndex((wday) => {
                        return wday.equals(day);
                      }), 1);
                      setByweekday(tmp);
                    }}>
                      <ListItemText primary={str}/>
                      <ListItemIcon>
                        <HighlightOffIcon/>
                      </ListItemIcon>
                    </ListItemButton>
                  </ListItem>);
                })}
              </List>
              </Box>) : null}


            </RadioGroup>
          </Box>) : null}

          {frequency === RRule.WEEKLY ? (<Box>
            <NumberInput default={interval} label='Weeks between repetitions' min={1} onChange={(val, e) => {
              setInterval(val || 1);
            }}/>
            
            <ToggleButtonGroup value={byweekday.map((day) => day.weekday)} aria-label='weekdays choice' onChange={(e, value) => {
              setByweekday(value.map((day) => new Weekday(day)));
            }}>
              <ToggleButton value={0} aria-label='Monday'>Monday</ToggleButton>
              <ToggleButton value={1} aria-label='Tuesday'>Tuesday</ToggleButton>
              <ToggleButton value={2} aria-label='Wednesday'>Wednesday</ToggleButton>
              <ToggleButton value={3} aria-label='Thursday'>Thursday</ToggleButton>
              <ToggleButton value={4} aria-label='Friday'>Friday</ToggleButton>
              <ToggleButton value={5} aria-label='Saturday'>Saturday</ToggleButton>
              <ToggleButton value={6} aria-label='Sunday'>Sunday</ToggleButton>
            </ToggleButtonGroup>
          </Box>) : null}

          {frequency === RRule.DAILY || !props.long ? (<Box>
            <NumberInput default={interval} label='Days between repetitions' min={props.long ? 1 : 0} onChange={(val, e) => {
              if ((val || 0) + hours + minutes === 0) {
                setInterval(1);
                return;
              }
              setInterval(val !== null ? val : 1);
              if (val) {
                setHours(0);
                setMinutes(0);
              }
            }}/>
          </Box>) : null}

          {!props.long ? (<Box>
            <NumberInput default={hours} label='Hours between repetitions' min={0} onChange={(val, e) => {
              if ((val || 0) + interval + minutes === 0) {
                setHours(1);
                return;
              }
              setHours(val || 0);
              if (val !== 0 || minutes !== 0) setInterval(0);
            }}/>
            <NumberInput default={minutes} label='Minutes between repetitions' min={0} onChange={(val, e) => {
              if ((val || 0) + hours + interval === 0) {
                setMinutes(1);
                return;
              }
              setMinutes(val || 0);
              if (hours !== 0 || val !== 0) setInterval(0);
            }}/>
          </Box>) : null}
        </Box>

        {/* Datetime picker to choose when the repetition ends, in local time, or how many repetitions to do, with an option to set it to indefinite */}
        <FormLabel id='repetitionEndCheckLabel'>Choose end of repetition</FormLabel>
        <RadioGroup aria-labelledby='repetitionEndCheckLabel' name='repetitionEndCheck' id='repetitionEndCheck' defaultValue={endType}>
          <FormControlLabel value={EndType.NONE} control={<Radio onChange={(e) => {
            if (e.target.checked) setEndType(EndType.NONE);
          }} />} label={offset !== undefined ? 'Until stopped' : 'Indefinite'}/>

          <FormControlLabel value={EndType.COUNT} control={<Radio onChange={(e) => {
            if (e.target.checked) setEndType(EndType.COUNT);
          }}/>} label='After some repetitions'/>
          {endType === EndType.COUNT ? (<Box>
            <NumberInput default={count} label='Choose a number of repetitions' min={1} onChange={(val, e) => {
              setCount(val || 1);
            }}/>
          </Box>) : null}

          {offset === undefined ? 
          <FormControlLabel value={EndType.DATE} control={<Radio onChange={(e) => {
            if (e.target.checked) setEndType(EndType.DATE);
          }}/>} label='On a specified date'/>
          : null}
          {endType === EndType.DATE ? (<LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale='en-gb'>
            <DateTimePicker
            value={until}
            onChange={(newTime) => {
              if (newTime !== null) setUntil(newTime);
            }}
            viewRenderers={{
              hours: renderTimeViewClock,
              minutes: renderTimeViewClock,
              seconds: renderTimeViewClock,
            }}/>
          </LocalizationProvider>) : null}
        </RadioGroup>
        
        <Button variant='contained' onClick={() => {
          let rruleData: RRuleData = {type: 'fullData', freq: Frequency.DAILY, interval: 1, dtstart: dtStart};
          if (props.long) {
            rruleData.freq = frequency !== undefined ? frequency : Frequency.DAILY;
            rruleData.interval = interval;
            rruleData.byweekday = frequency !== undefined && 
                                  (frequency === Frequency.WEEKLY || (frequency < Frequency.WEEKLY && repetitionType === RepetitionType.WEEKDAYS)) ? 
                                  byweekday : undefined;
            rruleData.bymonthday = frequency !== undefined && frequency <= Frequency.MONTHLY && repetitionType === RepetitionType.DAYS ? bymonthday : undefined;
            rruleData.bymonth = frequency === Frequency.YEARLY ? bymonth : undefined;
          } else if (interval === 0){
            rruleData.freq = Frequency.MINUTELY;
            rruleData.interval = hours * 60 + minutes;
          } else {
            rruleData.interval = interval;
          }
          rruleData.until = endType === EndType.DATE ? until : undefined;
          rruleData.count = endType === EndType.COUNT ? count : undefined;
          props.onSubmit(rruleData, offset);
        }}>
          Save repetition
        </Button>
        <Button variant='contained' onClick={props.onDelete}>
          Delete repetition
        </Button>
    </Box>
  )
}

export default RRuleEditor;