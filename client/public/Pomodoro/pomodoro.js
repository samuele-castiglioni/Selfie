dayjs.extend(window.dayjs_plugin_utc);

let userID = undefined;

const token = localStorage.getItem('token');

try {
  const decodedToken = jwt_decode(token);
  userID = decodedToken.userId;
} catch(err) {}
  
let plannedDate = undefined;

let plannedCycles = undefined;

let plannedStudy = undefined;

let plannedRest = undefined;

let planID = undefined;

const storedData = localStorage.getItem('pomodoroPlan');
if (storedData) {
  const data = JSON.parse(storedData);
  plannedCycles = data.cycles;
  plannedStudy = data.study;
  plannedRest = data.rest;
  plannedDate = data.date;
  planID = data.id;
}

const validPlan = () => {
  return (plannedStudy && plannedCycles && 
    (plannedRest || plannedCycles === 1) && 
    plannedDate && planID
  );
}

const getSkippedCycles = () => {
  const storedskip = localStorage.getItem('skippedCycles');
  if (!storedskip) return 0;

  return JSON.parse(storedskip);
}

const setSkippedCycles = (n) => {
  localStorage.setItem('skippedCycles', JSON.stringify(n));
}

// elemento form che contiene le info finali del pomodoro
const studyForm = document.getElementById('studyForm');

const recommendedForm = document.getElementById('recommendedForm');
// elemento che contiene il numero di cicli
const studyTimeEl = document.getElementById('studyTime');

const restTimeEl = document.getElementById('restTime');

const studyCyclesEl = document.getElementById('studyCycles');

const stopButton = document.getElementById('stopButton');

const restartButton = document.getElementById('restartButton');

const skipButton = document.getElementById('skipButton');

const styleSheet = document.createElement("style");
// Aggiunge il foglio di stile creato all'elemento head del documento
document.head.appendChild(styleSheet)

if (plannedStudy > 0 && plannedCycles > 0 && (plannedRest > 0 || plannedCycles === 1)){
  studyTimeEl.value = plannedStudy;
  studyCyclesEl.value = plannedCycles;
  restTimeEl.value = plannedRest;
}

const recommendedTime = (time) => {
  if (time <= 35) {
    return [time, 1, 1];
  }
  let n = time / 5;
  let study = 30;
  let rest = 5;
  let last = 'study3';
  while (time % (study+rest) !== 0 && n > 0) {
    switch (last) {
      case 'rest':
        last = 'study1';
        rest = rest+5;
        break;
      case 'study1':
        last = 'study2';
        study = study+5;
        break;
      case 'study2':
        last = 'study3';
        study = study+5;
        break;
      case 'study3':
        last = 'rest';
        study = study+5;
        break;
      default:
    }
    n -= 1;
  }
  return [study, time / (study+rest), rest];
}

// indica se il timer è attivo, usato per prevenire submit durante l'esecuzione del pomodoro
let working = false;

recommendedForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (working) return;
  const availableUnit = document.getElementById('availableTimeUnit').value;
  if (availableUnit !== 'hours' && availableUnit !== 'minutes') return;
  const availableTime = availableUnit === 'minutes' ? parseInt(document.getElementById('availableTime').value, 10) :
  parseInt(document.getElementById('availableTime').value, 10) * 60;
  
  if (availableTime % 5 !== 0) {
    alert('Please input a multiple of 5 minutes');
    return;
  }
  const [study, cycles, rest] = recommendedTime(availableTime);
  document.getElementById('studyTime').value = study;
  studyCyclesEl.value = cycles;
  document.getElementById('restTime').value = rest;
});

const handleSkippedCycles = () => {
  console.log(`Plan valid: ${userID && validPlan()}`);
  if (userID && validPlan()) {
    //SWITCH
    //axios.delete(`http://localhost:8000/api/users/${userID}/pomodoros/${planID}`).catch();
    axios.delete(`https://site242509.tw.cs.unibo.it/api/users/${userID}/pomodoros/${planID}`).catch();

    if (getSkippedCycles()){
      const p = {
        skipped: getSkippedCycles(),
        date: dayjs(plannedDate).utc().toISOString(),
        studyTime: plannedStudy,
        restTime: plannedRest
      }
      console.log('sumbitting skipped cycles');
          console.log(p);
      //SWITCH
      //axios.post(`http://localhost:8000/api/users/${userID}/addskippedpomodoro`, p).catch();
      axios.post(`https://site242509.tw.cs.unibo.it/api/users/${userID}/addskippedpomodoro`, p).catch();

    } 
    localStorage.setItem('pomodoroPlan', undefined);
    plannedCycles = undefined;
    plannedDate = undefined;
    plannedStudy = undefined;
    plannedRest = undefined;
  }
}

// firstStart indica il millisecondo unix in cui è stato svolto il primo submit
// (usando dayjs è Dayjs.unix(), con Date è Date.now())
let firstStart = 0;
// tempo di studio in minuti
let studyTime = 0;
// numero di cicli da svolgere
let cycles = 0;
// tempo di riposo in minuti
let restTime = 0;

let start = 0;

let animationDuration = 0;

// cicli di studio completati
let passedCycles = 0;

let lastCycleEnd = 0;

let lastStudyEnd = 0;

// due variabili su cui verrà chiamato setInterval e clearInterval,
// a seconda se si sia in fase di studio o di pausa
// in fondo a questa funzione viene eseguito studying = setInterval(studyTimer, 1000);
let resting;

let studying;
// funzione che aggiorna il timer al centro dello schermo e
// e l'animazione del pomodoro
const studyTimer = () => {
  const now = Date.now();
  // Calcola la differenza tra il tempo di fine di questo periodo di studio e il tempo corrente
  const difference = studyTime*60000 + lastCycleEnd - now;
  // Se la differenza è minore o uguale a 0, ferma l'intervallo
  if (difference <= 0) {
    clearInterval(studying);
    
    passedCycles += 1;
    //TODO: Add notification

    lastStudyEnd = Date.now();
    styleSheet.innerText = 
      `.blob::before, .blob::after {
        animation: blobbing-up ${passedCycles < cycles ? (restTime * 60) : 1}s linear reverse forwards;
        animation-delay: ${((lastStudyEnd-firstStart))}ms;
      }`;
    // se ci sono ancora cicli da completare
    if (passedCycles < cycles) {
      // Pulisce il testo dell'elemento con id 'timerDisplay'
      document.getElementById('timerDisplay').textContent = `${String(restTime).padStart(2, '0')}:00`;
      resting = setInterval(restTimer, 1000);
    }
    else {
      //TODO: Add notification

      working = false;
      document.getElementById('timerDisplay').textContent = "Done!";

      /*window.APIHost.delete(`/api/users/${userID}/pomodoros/${planID}`).catch();
      window.fetch(`http://localhost:8000//api/users/${userID}/pomodoros/${planID}`, {
        method: 'DELETE',
        body: {

        }
      })*/
      handleSkippedCycles();
    }
    return;
  }
  
  // Calcola i minuti e i secondi rimanenti
  const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((difference % (1000 * 60)) / 1000);
  
  // Visualizza il tempo rimanente nell'elemento con id 'timerDisplay'
  //padstart aggiunge uno zero prima della stringa se non raggiunge almeno una lunghezza di 2
  document.getElementById('timerDisplay').textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

// funzione che aggiorna il timer al centro dello schermo
// e l'animazione del pomodoro
const restTimer = () => {
  const now = Date.now();
  // Calcola la differenza tra il tempo di fine di questo periodo di pausa e il tempo corrente
  const difference = restTime * 60000 + lastStudyEnd - now;
  // Se la differenza è minore o uguale a 0, ferma l'intervallo
  if (difference <= 0) {
    clearInterval(resting);

    //TODO: Add notification
    
    lastCycleEnd = Date.now();
    styleSheet.innerText = 
      `.blob::before, .blob::after {
        animation: blobbing-up ${animationDuration}s linear forwards;
        animation-delay: ${(lastCycleEnd-firstStart)}ms;
      }`;
    // Pulisce il testo dell'elemento con id 'timerDisplay'
    document.getElementById('timerDisplay').textContent = `${String(studyTime).padStart(2, '0')}:00`;
    studying = setInterval(studyTimer, 1000);
    return;
  }

  // Calcola i minuti e i secondi rimanenti
  const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((difference % (1000 * 60)) / 1000);
  
  // Visualizza il tempo rimanente nell'elemento con id 'timerDisplay'
  //padstart aggiunge uno zero prima della stringa se non raggiunge almeno una lunghezza di 2
  document.getElementById('timerDisplay').textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}


// Aggiunge un listener per l'evento di submit al form con id 'studyForm'
studyForm.addEventListener('submit', function(event) {
  // Previene il comportamento di default dell'evento, che sarebbe il submit del form
  event.preventDefault();
  if (working) return;

  if (!firstStart) firstStart = Date.now();
  working = true;
  
  setSkippedCycles(0);

  // Ottiene il tempo di studio inserito dall'utente e lo converte in un numero intero
  studyTime = parseInt(document.getElementById('studyTime').value, 10);
  // Converte i minuti in secondi per l'animazione
  animationDuration = studyTime * 60; 
  
  cycles = parseInt(studyCyclesEl.value, 10);
  restTime = 1;
  if (cycles > 1){
    restTime = parseInt(document.getElementById('restTime').value, 10);
  }
  
  passedCycles = 0;
  
  start = Date.now();
  lastCycleEnd = start;
  lastStudyEnd = start;
  
  // Imposta l'animazione con durata dinamica per gli pseudo-elementi ::before e ::after
  styleSheet.innerText = `
    .blob::before, .blob::after {
      animation: blobbing-up ${animationDuration}s linear forwards;
      animation-delay: ${start-firstStart}ms;
    }
  `;
  // Imposta un intervallo che si ripete ogni secondo
  studying = setInterval(studyTimer, 1000);
});

stopButton.addEventListener('click', (event) => {
  if (!working) return;
  clearInterval(studying);
  clearInterval(resting);
  
  styleSheet.innerText = 
  `.blob::before, .blob::after {
    animation: blobbing-up ${1}s linear reverse forwards;
    animation-delay: ${((Date.now()-firstStart))}ms;
  }`;

  lastCycleEnd = Date.now();
  setSkippedCycles(cycles - passedCycles + getSkippedCycles());
  working = false;
  document.getElementById('timerDisplay').textContent = `00:00`;

  handleSkippedCycles();
});

restartButton.addEventListener('click', (event) => {
  if (!working) return;
  clearInterval(resting);
  clearInterval(studying);
  // se stavo riposando, tolgo il conteggio di questo ciclo
  if (lastCycleEnd < lastStudyEnd) {
    passedCycles -= 1;
  }
  lastCycleEnd = Date.now();
  styleSheet.innerText = 
    `.blob::before, .blob::after {
      animation: blobbing-up ${animationDuration}s linear forwards;
      animation-delay: ${(lastCycleEnd-firstStart)}ms;
    }`;
  // Pulisce il testo dell'elemento con id 'timerDisplay'
  document.getElementById('timerDisplay').textContent = `${String(studyTime).padStart(2, '0')}:00`;
  studying = setInterval(studyTimer, 1000);
});

skipButton.addEventListener('click', (event) => {
  if (!working) return;
  clearInterval(resting);
  clearInterval(studying);
  // se stavo studiando allora ho saltato un ciclo
  if (lastStudyEnd <= lastCycleEnd){
    setSkippedCycles(getSkippedCycles()+1);
    passedCycles += 1;
  }

  // se ci sono ancora cicli da completare
  if (passedCycles < cycles) {
    lastCycleEnd = Date.now();
    styleSheet.innerText = 
    `.blob::before, .blob::after {
      animation: blobbing-up ${animationDuration}s linear forwards;
      animation-delay: ${(lastCycleEnd-firstStart)}ms;
    }`;
    // Pulisce il testo dell'elemento con id 'timerDisplay'
    document.getElementById('timerDisplay').textContent = `${String(restTime).padStart(2, '0')}:00`;
    studying = setInterval(studyTimer, 1000);
  }
  else {
    lastStudyEnd = Date.now();
    styleSheet.innerText = 
      `.blob::before, .blob::after {
        animation: blobbing-up ${1}s linear reverse forwards;
        animation-delay: ${((lastStudyEnd-firstStart))}ms;
      }`;
    working = false;
    document.getElementById('timerDisplay').textContent = "Done!";
    handleSkippedCycles();
  }

});
