
import { useState } from "react";
import dayjs, {Dayjs} from "dayjs";
import utc from 'dayjs/plugin/utc';
import RRuleEditor, { RRuleData, rrulefromString, rruletoString } from "../RRule/RRuleEditor.tsx";
import Box from "@mui/material/Box";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import Button from "@mui/material/Button";
import List from "@mui/material/List";
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import HighlightOffIcon from '@mui/icons-material/HighlightOff';
import { RRule } from "rrule";
import { ToggleButton, ToggleButtonGroup } from "@mui/material";
dayjs.extend(utc);

export type NotificationData = {
  repeat: RRuleData | {type: 'date', dtstart: Dayjs},
  offset: {days: number, hours: number, minutes: number},
  methods: string[]
}

export type DBNotification = {
  methods: string[];
  repeat?: string;
  date: string;
}

export type NotificationProps = {
  notification?: NotificationData,
  baseDate: Dayjs,
  onSave: (notificationData: NotificationData) => void;
  onDelete: () => void
}

export const toDBNotification = (n: NotificationData, evRRule?: RRule) : DBNotification | undefined => {
  let date: string; 
  if (n.repeat.type === 'date') {
    date = n.repeat.dtstart.utc().toISOString();
  } else {
    /*
    const evDate = evRRule ? 
      evRRule.after(dayjs(window.timeMachine).add(n.offset.days, 'day').add(n.offset.hours, 'hour').add(n.offset.minutes, 'minute').utc().toDate()) :
      n.repeat.dtstart.add(n.offset.days, 'day').add(n.offset.hours, 'hour').add(n.offset.minutes, 'minute').utc().toDate();
    if (evDate === null){
      console.log('notification gone');
      return undefined;
    }
    const notifDate = dayjs(evDate).subtract(n.offset.days, 'day').subtract(n.offset.hours, 'hour').subtract(n.offset.minutes, 'minute');
    */
    const rrule = new RRule({
      freq: n.repeat.freq,
      interval: n.repeat.interval,
      dtstart: n.repeat.dtstart.utc().toDate(),
      until: n.repeat.until?.utc().toDate(),
      count: n.repeat.count,
      byweekday: n.repeat.byweekday?.slice(),
      bymonthday: n.repeat.bymonthday?.slice(),
      bymonth: n.repeat.bymonth?.slice()
    });
    let next = rrule.after(dayjs(window.timeMachine).utc().toDate(), true);
    if (next === null) {
      next = n.repeat.dtstart.utc().toDate();
      /*
      console.log('notification gone');
      return undefined;
      */
    }
    date = next.toISOString();
  }

  const notification: DBNotification = {
    methods: n.methods.slice(),
    repeat: n.repeat.type === 'fullData' ? rruletoString(n.repeat) : undefined,
    date: date
  }

  return notification;
}

export const fromDBNotification = (e: DBNotification, base: Dayjs) : NotificationData | undefined => {
  let repeat: RRuleData | {type: 'date', dtstart: Dayjs} | undefined;
  let offset: {days: number, hours: number, minutes: number};
  if (e.repeat) {
    repeat = rrulefromString(e.repeat);
    if (!repeat) return;
    offset = {
      days: base.diff(repeat.dtstart, 'day'),
      hours: base.diff(repeat.dtstart, 'hour') % 24,
      minutes: base.diff(repeat.dtstart, 'minute') % 60
    }
  } else {
    const date = dayjs(e.date);
    repeat = {type: 'date', dtstart: date}
    offset = {
      days: base.diff(date, 'day'),
      hours: base.diff(date, 'hour') % 24,
      minutes: base.diff(date, 'minute') % 60
    }
  }

  const notification: NotificationData = {
    methods: e.methods.slice(),
    repeat: repeat,
    offset: offset
  }
  return notification;
}

export default function NotificationEditor(props: NotificationProps){
  const [repeat, setRepeat] = useState<RRuleData | {type: 'date', dtstart: Dayjs}>(props.notification ? props.notification.repeat : {type: 'date', dtstart: props.baseDate});
  const [methods, setMethods] = useState<string[]>(props.notification ? props.notification.methods : new Array<string>())
  const [offset, setOffset] = useState<{days: number, hours: number, minutes: number}>(props.notification?.offset || {days: 0, hours: 0, minutes: 0})

  return (<Box>
    <RRuleEditor long={false} initialState={repeat} offset={offset} onSubmit={(rruleData, rruleOffset) => {
        setRepeat(rruleData);
        setOffset(rruleOffset || {
          days: props.baseDate.diff(rruleData.dtstart, 'days'), 
          hours: props.baseDate.diff(rruleData.dtstart, 'hours') % 24,
          minutes: props.baseDate.diff(rruleData.dtstart, 'minutes') % 60,
        });
      }}
      onDelete={() => {
        setRepeat({type: 'date', dtstart: props.baseDate})
        setOffset({days: 0, hours: 0, minutes: 0});
      }}
    />
    <Box>
      <ToggleButtonGroup value={methods} aria-label="choice of notification methods" onChange={(e, val) => {
        setMethods(val);
      }}>
        <ToggleButton value={'e-mail'} aria-label="e-mail">e-mail</ToggleButton>
        <ToggleButton value={'whatsapp'} aria-label="whatsapp">Whatsapp</ToggleButton>
      </ToggleButtonGroup>
      <Button variant="contained" onClick={() => {
        const notif: NotificationData = {
          repeat: repeat.type === 'date' || repeat.count === 1 ? {type: 'date', dtstart: repeat.dtstart} : repeat,
          offset: offset || {days: 0, hours: 0, minutes: 0},
          methods: methods
        }
        props.onSave(notif);
      }}>
        Save notification settings
      </Button>
      <Button variant="contained" onClick={props.onDelete}>
        Remove notifications
      </Button>
    </Box>
  </Box>)
}