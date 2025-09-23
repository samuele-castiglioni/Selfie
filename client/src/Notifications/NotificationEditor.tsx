
import { useState } from "react";
import dayjs, {Dayjs} from "dayjs";
import RRuleEditor, { RRuleData } from "../RRule/RRuleEditor";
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


export type NotificationData = {
  repeat: RRuleData | {type: 'date', dtstart: Dayjs},
  offset: {days: number, hours: number, minutes: number},
  methods: string[]
}

export type NotificationProps = {
  notification?: NotificationData,
  baseDate: Dayjs,
  onSave: (notificationData: NotificationData) => void;
}

export default function NotificationEditor(props: NotificationProps){
  const [repeat, setRepeat] = useState<RRuleData | {type: 'date', dtstart: Dayjs}>(props.notification ? props.notification.repeat : {type: 'date', dtstart: props.baseDate});
  const [methods, setMethods] = useState<string[]>(props.notification ? props.notification.methods : new Array<string>())
  const [method, setMethod] = useState<string | undefined>(undefined);
  const [offset, setOffset] = useState<{days: number, hours: number, minutes: number} | undefined>(props.notification?.offset)

  return (<Box>
    <RRuleEditor long={false} initialState={repeat} offset={offset} onSubmit={(rruleData, rruleOffset) => {
      setRepeat(rruleData);
      setOffset(rruleOffset);
    }}/>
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
              <ListItemText primary={msg}/>
                <ListItemButton onClick={() => {
                  let tmp = methods.slice();
                  tmp.splice(tmp.indexOf(val), 1);
                  setMethods(tmp);
                }}>
                <ListItemIcon>
                  <HighlightOffIcon/>
                </ListItemIcon>
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
      <Button onClick={() => {
        const notif: NotificationData = {
          repeat: repeat.type === 'date' || repeat.count === 1 ? {type: 'date', dtstart: repeat.dtstart} : repeat,
          offset: offset || {days: 0, hours: 0, minutes: 0},
          methods: methods
        }
        props.onSave(notif);
      }}>
        Save notification settings
      </Button>
    </Box>
  </Box>)
}