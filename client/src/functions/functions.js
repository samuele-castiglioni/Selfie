import React, { useState } from "react";

// TODO
// anyone using this???
// delete
export function GetEventData() {
//  alert(EventName + StartingTime + FinishTime);
}

export function create_event() {
  alert('server called');
}

export function show_event() {
  alert('event showing');
}

export function handleSubmit(e) {
  // Prevent the browser from reloading the page
  e.preventDefault();

  // Read the form data
  const form = e.target;
  const formData = new FormData(form);
  console.log('fd ' + formData.name);
  console.log('fd = ' + formData.value)

  // You can pass formData as a fetch body directly:
//  fetch('/some-api', { method: form.method, body: formData });

  // Or you can work with it as a plain object:
  const formJson = Object.fromEntries(formData.entries());
  console.log(formJson);

  //my part
  console.log('in hs1');
  if (e.target.myInput){
    console.log('target present');
  }
  console.log('nome evento = ' + e.target.nome.value);
  console.log('inizio = ' + e.target.inizio.value);
  console.log('fine = ' + e.target.fine.value);
}
