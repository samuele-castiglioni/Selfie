import { useState } from "react";
import logo from './logo.svg';
import './App.css';
import * as functions from './functions/functions.js';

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

      <form method="post" onSubmit={functions.handleSubmit}>

        <label>
          Nome evento: <input name="nome" defaultValue="Some initial value" />
          Inizio evento: <input name="inizio" type="date" defaultValue="Some initial value" />
          <br />
          Fine evento: <input name="fine" type="date" defaultValue="Some initial value" />
        </label>

        <hr />

        <label>
          Evento prioritario: <input type="checkbox" name="myCheckbox" defaultChecked={true} />
        </label>

        <button type="reset">Reset form</button>

        <button type="submit">Submit form</button>

      </form>

    </div>
  );

}

export default App;
