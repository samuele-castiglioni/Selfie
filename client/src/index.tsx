import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App.js';
import reportWebVitals from './reportWebVitals.js';

import NotePage from './Notes/NotePage.tsx';
import { createBrowserRouter, RouterProvider } from 'react-router'; 
import NotesApp from './Notes/NotesApp.tsx';

import axios, { AxiosInstance } from 'axios';
import CalendarApp from './Calendar/CalendarApp.tsx';
import TimeMachineApp from './Calendar/TimeMachineApp.tsx';

import Login from './Components/Home/Login.tsx';
import UsrHome from './Components/Home/UsrHome.tsx';
import { Dayjs } from 'dayjs';

declare global {
  interface Window {
    APIHost: AxiosInstance,
    timeMachine: Dayjs | undefined, // this global variable sets the current time used by the application, if undefined use system time
  }
}

window.APIHost = axios.create({
  baseURL: 'http://localhost:9000',
});

window.timeMachine = undefined;

const router = createBrowserRouter([{
  path : '/',
  element : <App/>,
  errorElement : <> internal_error </>,
},/*{
  path : '/login',
  element : <Login/>,
  errorElement : <> internal_error </>,
},*/{
  path : '/home',
  element : <UsrHome/>,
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
}]);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <RouterProvider router={router}/>
  </React.StrictMode>
);

// If you want toDate() start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
