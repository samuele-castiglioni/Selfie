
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

export const toDBNotification = (n: NotificationData) : DBNotification | undefined => {
  let date: string; 
  if (n.repeat.type === 'date') {
    date = n.repeat.dtstart.utc().toISOString();
  } else {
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
    const next = rrule.after(dayjs(window.timeMachine).utc().toDate(), true);
    if (next === null) return undefined;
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
      days: repeat.dtstart.diff(base, 'day'),
      hours: repeat.dtstart.diff(base, 'hour') % 24,
      minutes: repeat.dtstart.diff(base, 'minute') % 60
    }
  } else {
    const date = dayjs(e.date);
    repeat = {type: 'date', dtstart: date}
    offset = {
      days: date.diff(base, 'day'),
      hours: date.diff(base, 'hour') % 24,
      minutes: date.diff(base, 'minute') % 60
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
  const [method, setMethod] = useState<string | undefined>(undefined);
  const [offset, setOffset] = useState<{days: number, hours: number, minutes: number}>(props.notification?.offset || {days: 0, hours: 0, minutes: 0})

  return (<Box>
    <RRuleEditor long={false} initialState={repeat} offset={offset} onSubmit={(rruleData, rruleOffset) => {
        setRepeat(rruleData);
        setOffset(rruleOffset || {
          days: rruleData.dtstart.diff(props.baseDate, 'days'), 
          hours: rruleData.dtstart.diff(props.baseDate, 'hours') % 24,
          minutes: rruleData.dtstart.diff(props.baseDate, 'minutes') % 60,
        });
      }}
      onDelete={() => {
        setRepeat({type: 'date', dtstart: props.baseDate})
        setOffset({days: 0, hours: 0, minutes: 0});
      }}
    />
    <Box>
      <Select value={method} onChange={(e) => {
        setMethod(e.target.value);
      }}>
        <MenuItem value='e-mail'>Via e-mail</MenuItem>
        <MenuItem value='whatsapp'>Via a Whatsapp message</MenuItem>
      </Select>
      <Button variant="contained" onClick={() => {
        if (method === undefined) return;
        if (methods.includes(method)) return;
        let tmp = methods.slice();
        tmp.push(method);
        setMethods(tmp);
      }}>
        Add notification method
      </Button>
      <List>
        {methods.map((val, i) => {
          let msg: String;
          switch(method) {
            case 'e-mail':
              msg = 'Via e-mail';
              break;
            case 'whatsapp':
              msg = 'Via a Whatsapp message';
              break;
            default:
              return null;
          }
          return (
            <ListItem disablePadding key={val}>
              <ListItemButton onClick={() => {
                let tmp = methods.slice();
                tmp.splice(tmp.indexOf(val), 1);
                setMethods(tmp);
              }}>
                <ListItemText primary={msg}/>
                <ListItemIcon>
                  <HighlightOffIcon/>
                </ListItemIcon>
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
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