import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals.js';
import { AuthProvider } from './Components/Home/App/AuthContext.tsx'; 
import App from './App'; 

import NotePage from './Notes/NotePage.tsx';
import { createBrowserRouter, RouterProvider } from 'react-router'; 
import NotesApp from './Notes/NotesApp.tsx';

import axios, { AxiosInstance } from 'axios';
import CalendarApp from './Calendar/CalendarApp.tsx';
import TimeMachineApp from './Calendar/TimeMachineApp.tsx';

import Login from './Components/Home/Login.tsx';
import Registration from './Components/Home/Registration.tsx';
import UsrHome from './Components/Home/UsrHome.tsx';
import dayjs, { Dayjs } from 'dayjs';

import { subscribeToPushNotifications } from './subscribeToPushNotifications.ts';
import RRuleEditor from './RRule/RRuleEditor.tsx';


declare global {
  interface Window {
    APIHost: AxiosInstance,
    timeMachine: Dayjs | undefined, // this global variable sets the current time used by the application, if undefined use system time
    subscribe: () => Promise<void>;
    broadcast: () => Promise<void>;
  }
}

window.APIHost = axios.create({
  // TODO delete alternative at deployment
  // SWITCH
  //baseURL: 'http://localhost:8000',
  baseURL: 'https://site242509.tw.cs.unibo.it:8000',
});

window.timeMachine = undefined;

const router = createBrowserRouter([{
  path : '/',
  element : <App/>,
  errorElement : <> internal_error </>,
},{
  path : '/login',
  element : <Login/>,
  errorElement : <> internal_error </>,
},{
  path : '/home',
  element : <UsrHome/>,
  errorElement : <> internal_error </>,
},{
  path : '/registration',
  element : <Registration/>,
  errorElement : <> internal_error </>,
},{
  path : '/notes',
  children: [
    {index: true, Component: NotesApp},
    {path:':noteId', Component: NotePage}
  ],
  errorElement : <> internal_error </>
},
{
  path: '/calendar/',
  element: <CalendarApp/>,
  errorElement: <> internal_error </>
},
{
  path: '/rrule',
  element: <RRuleEditor long={true} initialState={{type: 'date', dtstart: dayjs()}} onSubmit={(rrule, offset) => {
    console.log('RRule: ');
    console.log(rrule);
    console.log('Offset: ');
    console.log(offset);
  }}/>
}]);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <AuthProvider> 
      <RouterProvider router={router}/>
    </AuthProvider> 
  </React.StrictMode>
);

// TODO
// delete?
// If you want toDate() start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();

if("serviceWorker" in navigator){
  navigator.serviceWorker.register("/service-worker.js", { scope : '/' })
    .then((registration) => console.log("Service worker registered with scope: ", registration.scope))
    .catch((error) => console.log("Service worker registration failed.", error))
}

window.subscribe = async () => await subscribeToPushNotifications();

window.subscribe();
