import React, { useState, useEffect, useRef } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin, { DateClickArg } from "@fullcalendar/interaction";
import rrulePlugin from '@fullcalendar/rrule';
import { EventClickArg, EventInput } from '@fullcalendar/core/index.js';
import ical from 'ical';
import { datetime, RRule, RRuleSet, rrulestr } from 'rrule';
import Box from '@mui/material/Box';
import { Button, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Modal } from '@mui/material';
import AddCircleIcon from '@mui/icons-material/AddCircle';

import RRuleEditor, {RRuleEditorProps} from '../RRule/RRuleEditor.tsx';
import EventEditor, { CalendarEvent, DBEvent, EventProps, fromDBEvent, toDBEvent, toFullCalendarEvent } from './EventEditor.tsx';
import dayjs, { Dayjs } from 'dayjs';

import useUserProfile from '../Hooks/useUserProfile.ts';
import { useNavigate } from 'react-router-dom';
import PomodoroPlanner, { DBPomodoro, fromDBPomodoro, PomodoroPlan, pomToFullCalendar, savePomPlan, toDBPomodoro } from './PomodoroPlanner.tsx';

export type CalendarProps = {
  small?: boolean;
}

function CalendarApp(props: CalendarProps){
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [event, setEvent] = useState<CalendarEvent | undefined>(undefined);
  const [pomodoros, setPomodoros] = useState<PomodoroPlan[]>([]);
  const [pomodoro, setPomodoro] = useState<PomodoroPlan | undefined>(undefined);
  const [date, setDate] = useState<Dayjs | undefined>(undefined);
  const [newEvent, setNewEvent] = useState<boolean>(false);
  const [newPom, setNewPom] = useState<boolean>(false);
  const {userData, loading, error} = useUserProfile();
  const navigate = useNavigate();

  const calendarRef = useRef<FullCalendar | null>(null);
  
  
  useEffect(() => {
    if (error){
      navigate('/login');
      console.error(error);
    }
  }, [error, navigate]);

  const validEventCheck = (e: DBEvent): boolean => {
    return (userData && e.title && e.start && 
      (!e.notification || (
        e.notification.date && 
        e.notification.methods.length !== 0 && 
        (!e.notification.methods.includes('e-mail') || userData.email) &&
        (!e.notification.methods.includes('whatsapp') || userData.cellphone)
      ))
    ) || false;
  } 
  
  const validPomCheck = (p: DBPomodoro): boolean => {
    return (userData && p.cycles && p.restTime && p.scheduled && p.studyTime) || false;
  }

  useEffect(() => {
    const handleTimeMachineChange = (e: CustomEvent) => {
      const calendarApi = calendarRef.current?.getApi();
      if (calendarApi) {
        const now = e.detail.time?.toDate() || dayjs().toDate();
        calendarApi.setOption('now', now);
        calendarApi.today();
      }
    };

    window.addEventListener('timeMachineChanged', handleTimeMachineChange as EventListener);
    
    return () => {
      window.removeEventListener('timeMachineChanged', handleTimeMachineChange as EventListener);
    };
  }, []);

  useEffect(() => {
    if (loading || error) return;
    window.APIHost.get<DBEvent[]>(`/api/users/${userData?.id}/events`)
      .then((res) => {
        setEvents(res.data.map((e) => {
          return fromDBEvent(e);
        }))
      })
      .catch();
    window.APIHost.get<DBPomodoro[]>(`/api/users/${userData?.id}/pomodoros`)
      .then((res) => {
        setPomodoros(res.data.map((p) => {
          return fromDBPomodoro(p);
        }))
      })
      .catch()
  }, [userData]);
  
  const handleDateClick = (arg: DateClickArg) => {
    setDate(dayjs(arg.date));
  }
  
  const handleEventClick = (arg: EventClickArg) => {
    if (arg.event.extendedProps.pomodoro) {
      const p = pomodoros.find((p) => p.id === arg.event.id);
      if (!p) {
        console.log('Porco Dio');
        return;
      }
      savePomPlan(p);
      navigate('/pomodoro');
      return;
    }
    setEvent(events.find((e) => e.id === arg.event.id));
  }

  const postEvent = async (event: CalendarEvent) : Promise<{data: string}> => {
    const e = toDBEvent(event);
    if (!validEventCheck(e)) {
      return new Promise((resolve, reject) => {
        reject('Invalid event');
      })
    }
    return window.APIHost.post(`/api/users/${userData?.id}/events`, e);
  }

  const putEvent = async (event: CalendarEvent) : Promise<{data: string}> => {
    console.log(event);
    const e = toDBEvent(event);
    if (!validEventCheck(e)) {
      return new Promise((resolve, reject) => {
        reject('Invalid event');
      })
    }
    return window.APIHost.put(`/api/users/${userData?.id}/events/${event.id}`, e);
  }

  const deleteEvent = (event: CalendarEvent) => {
    console.log(event);
    window.APIHost.delete(`/api/users/${userData?.id}/events/${event.id}`);
    const tmp = events.slice();
    tmp.splice(events.findIndex((val) => val.id === event.id), 1);
    setEvents(tmp);
  }

  const postPom = async (pom: PomodoroPlan) : Promise<{data: string}> => {
    const p = toDBPomodoro(pom);
    if (!validPomCheck(p)) {
      return new Promise((resolve, reject) => {
        reject('Invalid event');
      })
    }
    return window.APIHost.post(`/api/users/${userData?.id}/pomodoros`, p);
  }

  const putPom = async (pom: PomodoroPlan) : Promise<{data: string}> => {
    console.log('modifying pomodoro');
    console.log(pom);
    const p = toDBPomodoro(pom);
    if (!validPomCheck(p)) {
      return new Promise((resolve, reject) => {
        reject('Invalid pomodoro');
      })
    }
    return window.APIHost.put(`/api/users/${userData?.id}/pomodoros/${pom.id}`, p);
  }

  const deletePom = (pom: PomodoroPlan) => {
    console.log('deleting pomodoro');
    console.log(pom);
    window.APIHost.delete(`/api/users/${userData?.id}/pomodoros/${pom.id}`);
    const tmp = pomodoros.slice();
    tmp.splice(pomodoros.findIndex((val) => val.id === pom.id), 1);
    setPomodoros(tmp);
  }
  
  if (loading) {
    return <div>Loading user profile...</div>
  }

  return (
    <Box className='wrapper' sx={{height: '100%', width: '100%'}}>
      <FullCalendar
        plugins={[
          dayGridPlugin, 
          interactionPlugin,
          rrulePlugin
        ]}
        ref={calendarRef}
        now={() => dayjs(window.timeMachine).toDate()}
        events={events.map((e) => {
          return toFullCalendarEvent(e);
        }).concat(pomodoros.map((p) => {
          return pomToFullCalendar(p);
        }))}
        initialDate={window.timeMachine?.toDate()}
        initialView={props.small ? 'dayGridWeek' : 'dayGridMonth'}
        editable={false}
        selectable={true}
        dateClick={props.small ? () => {navigate('/calendar')} : handleDateClick}
        eventClick={props.small ? () => {navigate('/calendar')} : handleEventClick}
      />
      {props.small ? null : 
      <Modal
        open={date !== undefined && !newEvent && event === undefined && !newPom && pomodoro === undefined}
        onClose={() => {
          setDate(undefined);
        }}
        aria-labelledby={`Event choice on date ${date?.date()}/${date?.month()}/${date?.year()}`}
      >
        <Box sx={{bgcolor: 'white'}}>
          <List>
            {events.filter((e) => {
              return (e.start.year() === date?.year() && e.start.month() === date.month() && e.start.date() === date.date());
            }).map((e) => {
              return (<ListItem>
                <ListItemButton onClick={() => {
                  setDate(undefined);
                  setEvent(e);
                }}>
                  <ListItemText primary={`Edit ${e.title}`}/>
                </ListItemButton>
              </ListItem>)
            })}
            {pomodoros.filter((p) => {
              return (p.date.year() === date?.year() && p.date.month() === date.month() && p.date.date() === date.date());
            }).map((p) => {
              return (<ListItem>
                <ListItemButton onClick={() => {
                  setDate(undefined);
                  setPomodoro(p);
                }}>
                  <ListItemText primary={`Edit Pomodoro Session`}/>
                </ListItemButton>
              </ListItem>)
            })}

            <ListItem>
              <ListItemButton onClick={() => {
                setNewEvent(true);
              }}>
                <ListItemIcon>
                  <AddCircleIcon />
                </ListItemIcon>
                <ListItemText primary='Create new event'/>
              </ListItemButton>
            </ListItem>
            <ListItem>
              <ListItemButton onClick={() => {
                setNewPom(true);
              }}>
                <ListItemIcon>
                  <AddCircleIcon />
                </ListItemIcon>
                <ListItemText primary='Create new Pomodoro Session'/>
              </ListItemButton>
            </ListItem>
          </List>
        </Box>
      </Modal>
      }
      {props.small ? null :
      <Modal
        open={event !== undefined || newEvent}
        onClose={() => {
          setDate(undefined);
          setEvent(undefined);
          setNewEvent(false);
        }}
        aria-labelledby={`Editing ${event ? `event ${event.title}` : 'new event'}`}
        disableScrollLock={false}
        sx={{overflowY: 'scroll'}}
      >
        <Box sx={{bgcolor: 'white'}}>
          <EventEditor 
            date={event?.start || date || dayjs(window.timeMachine)} 
            event={event}
            onSave={async (e: CalendarEvent) => {
              const tmp = events.slice();
              if (newEvent) {
                postEvent({...e}).then((res) => {
                  e.id=res.data;
                  tmp.push(e);
                  console.log(`Created new event with id ${e.id}`);
                }).catch((err) => console.error(err));
              } else {
                try {
                  await putEvent({...e});
                  tmp.splice(tmp.findIndex((val) => val.id === e.id), 1, e);
                } catch (err) {
                  console.error(err);
                }
              }
              // TODO delete these logs
              console.log('All events');
              console.log(tmp);
              setEvents(tmp);
              setEvent(undefined);
              setNewEvent(false);
            }}
            onDelete={() => {
              if (!newEvent && event){
                deleteEvent({...event});
              }
              setEvent(undefined);
              setNewEvent(false);
            }}
            onCancel={() => {
              setEvent(undefined);
              setNewEvent(false);
            }}
          />
        </Box>
      </Modal>
      }
      {props.small ? null :
      <Modal
        open={pomodoro !== undefined || newPom}
      >
        <Box sx={{bgcolor: 'white'}}>  
        <PomodoroPlanner 
          pomodoro={pomodoro}
          date={pomodoro?.date || date || dayjs(window.timeMachine)}
          onSave={async (p: PomodoroPlan) => {
            const tmp = pomodoros.slice();
            if (newPom) {
              postPom({...p}).then((res) => {
                p.id=res.data;
                tmp.push(p);
                console.log(`created new event with id ${p.id}`);
              }).catch((err) => console.error(err));
            } else {
              try {
                await putPom({...p});
                tmp.splice(tmp.findIndex((val) => val.id === p.id), 1, p);
              } catch (err) {
                console.error(err);
              }
            }
            console.log('All pomodoros');
            console.log(tmp);
            setPomodoros(tmp);
            setPomodoro(undefined);
            setNewPom(false);
          }}
          onDelete={() => {
            if (!newEvent && pomodoro){
              deletePom({...pomodoro});
            }
            setPomodoro(undefined);
            setNewPom(false);
          }}
          onCancel={() => {
            setPomodoro(undefined);
            setNewPom(false);
          }}
          />
        </Box>
      </Modal>}
    </Box>
  )
}

export default CalendarApp;
