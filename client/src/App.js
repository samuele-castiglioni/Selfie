import { useState } from "react";
import logo from './logo.svg';
import './App.css';
import * as functions from './functions/functions.js';
import CalendarApp from "./Calendar/CalendarApp.tsx";

console.log('in app');

function handleSubmit1(e) {
  e.preventDefault();
  if (e.target.myInput){
    console.log('target present');
  }
  console.log('text input = ' + e.target.myInput.value);
};

function App() {

  return (

    <div className="App">
      <CalendarApp/>
    </div>
  );

}

export default App;
