import React, { useState, useEffect } from 'react';
import { datetime, Frequency, RRule, RRuleSet, rrulestr, Weekday } from 'rrule';
import { DateTimePicker, renderTimeViewClock } from '@mui/x-date-pickers';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import 'dayjs/locale/en-gb'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { Dayjs } from 'dayjs';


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

export type RRuleEditorProps = {
  // include frequencies longer than and including Daily if true, combine Hourly and Minutely if false
  long: boolean,
  // start datetime
  dtStart: Dayjs,
  onSave: () => void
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

function RRuleEditor(props: RRuleEditorProps){

  // Tempo di inizio della ripetizione
  const [dtStart, setDtStart] = useState<Dayjs>(props.dtStart);

  const [indefinite, setIndefinite] = useState<boolean>(true);
  const [endType, setEndType] = useState<EndType>(EndType.NONE);
  const [dtEnd, setDtEnd] = useState<Dayjs | undefined>(undefined);
  const [count, setCount] = useState<number | undefined>(undefined);

  const [frequency, setFrequency] = useState<Frequency | undefined>(undefined);
  const [interval, setInterval] = useState<number>(1);

  const [minutes, setMinutes] = useState<number>(0);
  const [hours, setHours] = useState<number>(0);
  const [weekDays, setWeekDays] = useState<string[]>([]);
  const [monthRepetitionType, setMonthRepetitionType] = useState<RepetitionType | undefined>(undefined);
  const [monthDay, setMonthDay] = useState<number | undefined>(undefined);
  const [monthDays, setMonthDays] = useState<number[]>([]);
  // A weekday in the month is encoded as a number, where the units represent the day of the week (Monday=1) 
  // and the other digit represents the instance (13=first wednesday of the month); see getMonthWeekDayData()
  const [monthWeekDay, setMonthWeekDay] = useState<[number, number]>([1, 1]);
  const [monthWeekDays, setMonthWeekDays] = useState<number[]>([]);
  const [yearRepetitionType, setYearRepetitionType] = useState<RepetitionType | undefined>(undefined);
  const [yearDay, setYearDay] = useState<[number, number]>([1, 1]);
  const [yearDays, setYearDays] = useState<number[]>([]);
  const [yearWeekDay, setYearWeekDay] = useState<[number, number, number]>([1, 1, 1]);
  const [yearWeekDays, setYearWeekDays] = useState<number[]>([]);



  // Returns index to splice k into in order to keep the array ordered 
  const binarySearch = (arr: number[], l: number, r: number, k: number):[number, boolean] => {
    if (l > r) {
      if (r < 0) return [0, false];
      return arr[r] < k ? [l, false] : [r, false];
    }
    var m = (l+r)/2;

    if (arr[m] > k) return binarySearch(arr, l, m-1, k);
    if (arr[m] < k) return binarySearch(arr, m+1, r, k);

    return [m, true];
  }

  const addDay = (day: number, days: number[]) : [number[], boolean] => {
    const [i, exact] = binarySearch(days, 0, days.length-1, day);
    const days2 = days.slice();
    if (!exact) days2.splice(i, 0, day);
    return [days2, !exact];
  }

const removeDay = (day: number, days: number[]) : [number[], boolean] => {
  const [i, exact] = binarySearch(days, 0, days.length-1, day);
  const days2 = days.slice();
  if (exact) days2.splice(i, 1);
  return [days2, exact];
}

// n is a number where the units represent the day of the week (Monday=1), the tens the instance number within a month (13=first wednesday),
// and the others the month number in the year (1035=the third friday of October), 0 if not relevant
const getMonthWeekDayData = (n: number) : [number, number, number] => {
  var month = n / 100;
  if (month < 0) month = 0;
  else if (month > 12) month = 12;
  var week = (n % 100) / 10;
  if (week < 0) week = 0;
  else if (week > 5) week = 5;
  var day = n % 10;
  if (day < 0) day = 0;
  else if (day > 7) day = 7;
  return [month, week, day];
}

const getMonthWeekDayStrings = (month: number, week: number, day: number) : [string, string, string] => {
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
                    'Last';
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
const getMonthWeekDayCode = (month: number, week: number, day: number) : number => {
  if (month >= 0 && month <= 12 && week >= 0 && week <=5 && day >= 0 && day <= 7) return (month*100+week*10+day);
  return 0;
}
/*
const getYearDayData = (code: number) : [number, number] => {
  const month = code / 100;
  const day = code % 100;

}
*/
  return (
    <Box> 
      <FormControl>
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

        {/* Frequency selector */}
        {!props.long ? (<>
          <InputLabel id='frequencySelectLabel'>Frequency</InputLabel>
          <Select labelId='frequencySelectLabel' id='frequencySelect' value={frequency} label='Frequency' onChange={(e) => {
            setFrequency(e.target.value);
            setInterval(1);
          }}>      
            <MenuItem value={RRule.YEARLY}>Yearly</MenuItem>
            <MenuItem value={RRule.MONTHLY}>Monthly</MenuItem>
            <MenuItem value={RRule.WEEKLY}>Weekly</MenuItem>
            <MenuItem value={RRule.DAILY}>Daily</MenuItem>
          </Select>
        </>) : null}
        
        {/* Various interval pickers, specific to each option given to the user */}
        {frequency === RRule.YEARLY ? (<>
          <label for='yearInterval'>Years between repetitions:</label>
          <input type='number' id='yearInterval' min={1} onChange={(e) => {
            setInterval(parseInt(e.target.value));
          }}/>

          <RadioGroup aria-label='Choice of year repetition type'>
            <FormControlLabel control={<Radio onChange={(e) => {
              if (e.target.checked) setYearRepetitionType(RepetitionType.DAYS);
            }}/>} label='On the given days of the year' />
            {yearRepetitionType === RepetitionType.DAYS ? (<>
              <Box>
                <List>
                  {yearDays.map((code, i) => {
                    return (<ListItem disablePadding>
                      <ListItemText primary={code}/>
                      <ListItemButton onClick={() => {
                        const [days, modified] = removeDay(code, monthDays);
                        if (modified) setMonthDays(days);
                      }}>
                        <ListItemIcon>
                          <HighlightOffIcon/>
                        </ListItemIcon>
                      </ListItemButton>
                    </ListItem>);
                  })}
                </List>
                <Button variant='contained' onClick={() => {
                  const code = getMonthWeekDayCode(yearDay[0], 0, yearDay[1]);
                  const [days, mod] = addDay(code, yearDays);
                  if (mod) setYearDays(days);
                }}>
                  Add
                </Button>
              </Box>
            </>) : null};
            <FormControlLabel control={<Radio onChange={(e) => {
              if (e.target.checked) setYearRepetitionType(RepetitionType.WEEKDAYS);
            }}/>} label='On the given weekdays of the year' />
            {yearRepetitionType === RepetitionType.WEEKDAYS ? (<>
            <Box>
              <Box>On </Box>
              <Select value={yearWeekDay[1]} onChange={(e) => {
                setYearWeekDay([yearWeekDay[0], e.target.value, yearWeekDay[2]]);
              }}>
                <MenuItem value={0}>every </MenuItem>
                <MenuItem value={1}>the first </MenuItem>
                <MenuItem value={2}>the second </MenuItem>
                <MenuItem value={3}>the third </MenuItem>
                <MenuItem value={4}>the fourth </MenuItem>
                <MenuItem value={5}>the last </MenuItem>
              </Select>
              <Select value={yearWeekDay[2]} onChange={(e) => {
                setYearWeekDay([yearWeekDay[0], yearWeekDay[1], e.target.value])
              }}>
                <MenuItem value={1}>Monday</MenuItem>
                <MenuItem value={2}>Tuesday</MenuItem>
                <MenuItem value={3}>Wednesday</MenuItem>
                <MenuItem value={4}>Thursday</MenuItem>
                <MenuItem value={5}>Friday</MenuItem>
                <MenuItem value={6}>Saturday</MenuItem>
                <MenuItem value={7}>Sunday</MenuItem>
              </Select>
              <Box>of</Box>
              <Select value={yearWeekDay[0]} onChange={(e) => {
                setYearWeekDay([e.target.value, yearWeekDay[1], yearWeekDay[2]]);
              }}>
                <MenuItem value={1}>January</MenuItem>
                <MenuItem value={2}>February</MenuItem>
                <MenuItem value={3}>March</MenuItem>
                <MenuItem value={4}>April</MenuItem>
                <MenuItem value={5}>May</MenuItem>
                <MenuItem value={6}>June</MenuItem>
                <MenuItem value={7}>July</MenuItem>
                <MenuItem value={8}>August</MenuItem>
                <MenuItem value={9}>September</MenuItem>
                <MenuItem value={10}>October</MenuItem>
                <MenuItem value={11}>November</MenuItem>
                <MenuItem value={12}>December</MenuItem>
              </Select>
              <Button variant='contained' onClick={() => {
                const instances = yearWeekDay[1] === 0 ? [1, 2, 3, 4, 5] : 
                                  yearWeekDay[1] !== undefined ? [yearWeekDay[1]] :
                                  [];
                if (yearWeekDay[1] !== undefined) {
                  instances.forEach((val, i, arr) => {
                    const code = getMonthWeekDayCode(yearWeekDay[0], val, yearWeekDay[2]);
                    const [days, mod] = addDay(code, yearWeekDays);
                    if (mod) setYearWeekDays(days);
                  })
                }
              }}>
                Add
              </Button>
            </Box>
            <List>
              {monthWeekDays.map((code, i) => {
                const [month, week, day] = getMonthWeekDayData(code);
                const [monthString, weekString, dayString] = getMonthWeekDayStrings(month, week, day);
                return (<ListItem disablePadding>
                  <ListItemText primary={`On the ${weekString} ${dayString} of ${monthString}`}/>
                  <ListItemButton onClick={() => {
                    const [codes, modified] = removeDay(code, yearWeekDays);
                    if (modified) setYearWeekDays(codes);
                  }}>
                    <ListItemIcon>
                      <HighlightOffIcon/>
                    </ListItemIcon>
                  </ListItemButton>
                </ListItem>);
              })}
            </List>
            </>) : null}
          </RadioGroup>

        </>) : null}

        {frequency === RRule.MONTHLY ? (<>
          <label for='monthInterval'>Months between repetitions:</label>
          <input type='number' id='monthInterval' min={1} onChange={(e) => {
            setInterval(parseInt(e.target.value));
          }}/>
          <RadioGroup aria-label='Choice of month repetition type' id='monthRepetitionChoice'>
            <FormControlLabel control={<Radio onChange={(e) => {
              if (e.target.checked) setMonthRepetitionType(RepetitionType.DAYS);
            }}/>} label='On the given days of the month'/>
            {monthRepetitionType === RepetitionType.DAYS ? (<>
              <label for='addMonthDay'>Add or remove days of the month:</label>
              <input type='number' id='addMonthDay' min={1} max={31} onChange={(e) => {
                const n = parseInt(e.target.value);
                if (n > 0 && n <= 31) setMonthDay(n);
                else setMonthDay(undefined);
              }} onKeyDown={(e) => {
                if (e.key === 'Enter' && monthDay !== undefined) {
                  const [newDays, modified] = addDay(monthDay, monthDays);
                  if (modified) setMonthDays(newDays);
                }
              }}/>
              <List>
                {monthDays.map((day, i) => {
                  return (<ListItem disablePadding>
                    <ListItemText primary={day}/>
                    <ListItemButton onClick={() => {
                      const [days, modified] = removeDay(day, monthDays);
                      if (modified) setMonthDays(days);
                    }}>
                      <ListItemIcon>
                        <HighlightOffIcon/>
                      </ListItemIcon>
                    </ListItemButton>
                  </ListItem>);
                })}
              </List>
            </>) : null}

            <FormControlLabel control={<Radio onChange={(e) => {
              if (e.target.checked) setMonthRepetitionType(RepetitionType.WEEKDAYS);
            }}/>} label='On given weekdays'/>
            
            {monthRepetitionType === RepetitionType.WEEKDAYS ? (<>
            <Box>
              <Box>On </Box>
              <Select value={monthWeekDay[0]} onChange={(e) => {
                setMonthWeekDay([e.target.value, monthWeekDay[1]])
              }}>
                <MenuItem value={0}>every </MenuItem>
                <MenuItem value={1}>the first </MenuItem>
                <MenuItem value={2}>the second </MenuItem>
                <MenuItem value={3}>the third </MenuItem>
                <MenuItem value={4}>the fourth </MenuItem>
                <MenuItem value={5}>the last </MenuItem>
              </Select>
              <Select value={monthWeekDay[1]} onChange={(e) => {
                setMonthWeekDay([monthWeekDay[0], e.target.value])
              }}>
                <MenuItem value={1}>Monday</MenuItem>
                <MenuItem value={2}>Tuesday</MenuItem>
                <MenuItem value={3}>Wednesday</MenuItem>
                <MenuItem value={4}>Thursday</MenuItem>
                <MenuItem value={5}>Friday</MenuItem>
                <MenuItem value={6}>Saturday</MenuItem>
                <MenuItem value={7}>Sunday</MenuItem>
              </Select>
              <Button variant='contained' onClick={() => {
                const instances = monthWeekDay[0] === 0 ? [1, 2, 3, 4, 5] : 
                                  monthWeekDay[0] !== undefined ? [monthWeekDay[0]] :
                                  [];
                if (monthWeekDay[1] !== undefined) {
                  instances.forEach((val, i, arr) => {
                    const code = getMonthWeekDayCode(0, val, monthWeekDay[1]);
                    const [days, mod] = addDay(code, monthWeekDays);
                  })
                }
              }}>
                Add
              </Button>
            </Box>
            <List>
              {monthWeekDays.map((code, i) => {
                const [month, week, day] = getMonthWeekDayData(code);
                const [monthString, weekString, dayString] = getMonthWeekDayStrings(month, week, day);
                return (<ListItem disablePadding>
                  <ListItemText primary={`On the ${weekString} ${dayString}`}/>
                  <ListItemButton onClick={() => {
                    const [codes, modified] = removeDay(code, monthWeekDays);
                    if (modified) setMonthWeekDays(codes);
                  }}>
                    <ListItemIcon>
                      <HighlightOffIcon/>
                    </ListItemIcon>
                  </ListItemButton>
                </ListItem>);
              })}
            </List>
            </>) : null}


          </RadioGroup>
        </>) : null}

        {frequency === RRule.WEEKLY ? (<>
          <label for='weekInterval'>Weeks between repetitions:</label>
          <input type='number' id='weekInterval' min={1} onChange={(e) => {
            setInterval(parseInt(e.target.value));
          }}/>
          
          <ToggleButtonGroup value={weekDays} aria-label='weekdays choice' onChange={(e, value) => {
            setWeekDays(value);
          }}>
            <ToggleButton value='monday' aria-label='Monday'>Monday</ToggleButton>
            <ToggleButton value='tuesday' aria-label='Tuesday'>Tuesday</ToggleButton>
            <ToggleButton value='wednesday' aria-label='Wednesday'>Wednesday</ToggleButton>
            <ToggleButton value='thursday' aria-label='Thursday'>Thursday</ToggleButton>
            <ToggleButton value='friday' aria-label='Friday'>Friday</ToggleButton>
            <ToggleButton value='saturday' aria-label='Saturday'>Saturday</ToggleButton>
            <ToggleButton value='sunday' aria-label='Sunday'>Sunday</ToggleButton>
          </ToggleButtonGroup>
        </>) : null}

        {frequency === RRule.DAILY ? (<>
          <label for='dayInterval'>Days between repetitions:</label>
          <input type='number' id='dayInterval' min={1} onChange={(e) => {
            setInterval(parseInt(e.target.value));
          }}/>
        </>) : null}

        {!props.long ? (<>
          <label for='hoursRepetition'>Hours between repetitions:</label>
          <input type='number' name='hoursRepetition' id='hoursRepetition' min={0} onChange={(e) => {
            setHours(parseInt(e.target.value));
          }}/>
          <label for='hoursRepetition'>Minutes between repetitions:</label>
          <input type='number' name='minutesRepetition' id='minutesRepetition' min={0} onChange={(e) => {
            setMinutes(parseInt(e.target.value));
          }}/>

          <datalist id='defaultMinutes'>
            <option value='15'></option>
            <option value='30'></option>
            <option value='45'></option>
          </datalist>
        </>) : null}

        {/* Datetime picker to choose when the repetition ends, in local time, or how many repetitions to do, with an option to set it to indefinite */}
        <FormLabel id='repetitionEndCheckLabel'>Choose end of repetition</FormLabel>
        <RadioGroup aria-labelledby='repetitionEndCheckLabel' name='repetitionEndCheck' id='repetitionEndCheck'>
          <FormControlLabel value={EndType.NONE} control={<Radio onChange={(e) => {
            if (e.target.checked) setEndType(EndType.NONE);
          }} />} label='Indefinite'/>

          <FormControlLabel value={EndType.COUNT} control={<Radio onChange={(e) => {
            if (e.target.checked) setEndType(EndType.COUNT);
          }}/>} label='After some repetitions'/>
          {endType === EndType.COUNT ? (<>
            {/* TODO: sostituire con Number da base-UI */}            
            <div>Choose a number of repetitions </div>
            {endType === EndType.COUNT ? (<input type='number' id='repetitionCount' value={count} onChange={(e) => {
              setCount(parseInt(e.target.value));
            }}/>) : null}
          </>) : null}

          <FormControlLabel value={EndType.DATE} control={<Radio onChange={(e) => {
            if (e.target.checked) setEndType(EndType.DATE);
          }}/>} label='On a specified date'/>
          {endType === EndType.DATE ? (<LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale='en-gb'>
            <DateTimePicker
            value={dtEnd}
            onChange={(newTime) => {
              if (newTime !== null) setDtEnd(newTime);
            }}
            viewRenderers={{
              hours: renderTimeViewClock,
              minutes: renderTimeViewClock,
              seconds: renderTimeViewClock,
            }}/>
          </LocalizationProvider>) : null}
        </RadioGroup>
        
      </FormControl>
    </Box>
  )
}

export default RRuleEditor;