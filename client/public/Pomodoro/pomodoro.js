// elemento form che contiene le info finali del pomodoro
const studyForm = document.getElementById('studyForm');
// elemento che contiene il numero di cicli
const studyCyclesEl= document.getElementById('studyCycles');

// Al caricamento della pagina rimuove restTime se il numero di cicli non è ancora impostato o se è 1
if (studyCyclesEl.value <= 1){
  document.getElementById('restTime').parentElement.remove();
}

// Aggiunge e rimuove dinamicamente l'input per il tempo di riposo
studyCyclesEl.addEventListener('change', function(event){
  event.preventDefault();

  let restEl = document.getElementById('restTime');
  if(!restEl && studyCyclesEl.value > 1){
    studyCyclesEl.parentNode.insertAdjacentHTML('afterend',`
      <div>
        <label for="restTime">Enter restTime: </label>
        <input type="number" id="restTime" name="restTime" min="1" required>
      </div>
    `);
  } else if(restEl && studyCyclesEl.value <= 1){
    restEl.parentElement.remove();
  }
})


// indica se il timer è attivo, usato per prevenire submit durante l'esecuzione del pomodoro
let working = false;
// firstStart indica il millisecondo unix in cui è stata caricata la pagina per la prima volta
// (usando dayjs è Dayjs.unix(), con Date è Date.now())
let firstStart = 0;
// Aggiunge un listener per l'evento di submit al form con id 'studyForm'
studyForm.addEventListener('submit', function(event) {
  // Previene il comportamento di default dell'evento, che sarebbe il submit del form
  event.preventDefault();

  // delta rappresenta il tempo in secondi passato dal caricamento della pagina
  // viene usato per aggiungere un delay all'animazione su css, una soluzione un po' alla buona
  // se trovate di meglio ottimo ma non so se ci sia tanto meglio
  let delta = 0;
  if (firstStart) delta = (Date.now() - firstStart)/1000;
  else firstStart = Date.now();
  if (working) return;
  working = true;

  // Ottiene il tempo di studio inserito dall'utente e lo converte in un numero intero
  const studyTime = parseInt(document.getElementById('studyTime').value, 10);
  // Converte i minuti in secondi per l'animazione
  const animationDuration = studyTime * 60; 

  let cycles = parseInt(studyCyclesEl.value, 10);
  let restTime = 1;
  if (cycles > 1){
    restTime = parseInt(document.getElementById('restTime').value, 10);
  }
  
  
  // Imposta l'animazione con durata dinamica per gli pseudo-elementi ::before e ::after
  const styleSheet = document.createElement("style");
  styleSheet.innerText = `
    .blob::before, .blob::after {
      animation: blobbing-up ${animationDuration}s ease forwards;
      animation-delay: ${delta}s;
    }
  `;

  // Aggiunge il foglio di stile creato all'elemento head del documento
  document.head.appendChild(styleSheet)

  // Calcola il tempo di fine aggiungendo la durata del timer al tempo corrente
  const start = Date.now();
  const cycleTime = studyTime*60000 + restTime*60000;
  // cicli di studio completati
  let passedCycles = 0;
  // due variabili su cui verrà chiamato setInterval e clearInterval,
  // a seconda se si sia in fase di studio o di pausa
  // in fondo a questa funzione viene eseguito studying = setInterval(studyTimer, 1000);
  let resting;
  let studying;
  
  // funzione che aggiorna il timer al centro dello schermo e
  // e l'animazione del pomodoro
  let studyTimer = function() {
    const now = Date.now();
    // Calcola la differenza tra il tempo di fine di questo periodo di studio e il tempo corrente
    const difference = studyTime*60000 + start + passedCycles * cycleTime - now;
    // Se la differenza è minore o uguale a 0, ferma l'intervallo
    if (difference <= 0) {
      clearInterval(studying);
      
      passedCycles += 1;

      /**
       * POTENZIALE PROBLEMA: qui imposto l'animazione supponendo 
       * che ogni ciclo sia stato completato, ma nelle specifiche
       * del progetto si possono saltare cicli in vari punti diversi
       */
      styleSheet.innerText = `
        .blob::before, .blob::after {
          animation: blobbing-up ${passedCycles < cycles ? (restTime * 60) : 1}s ease reverse forwards;
          animation-delay: ${((passedCycles-1)*cycleTime/1000) + studyTime*60 + delta}s;
        }
      `;
      
      // se ci sono ancora cicli da completare
      if (passedCycles < cycles) {
      // Pulisce il testo dell'elemento con id 'timerDisplay'
        document.getElementById('timerDisplay').textContent = `${String(restTime).padStart(2, '0')}:00`;
        resting = setInterval(restTimer, 1000);
      }
      else {
        working = false;
        document.getElementById('timerDisplay').textContent = "You are done!";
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
  let restTimer = function(){
    const now = Date.now();
    // Calcola la differenza tra il tempo di fine di questo periodo di pausa e il tempo corrente
    const difference = start + passedCycles * cycleTime - now;
    // Se la differenza è minore o uguale a 0, ferma l'intervallo
    if (difference <= 0) {
      clearInterval(resting);
      // Pulisce il testo dell'elemento con id 'timerDisplay'
      
      styleSheet.innerText = `
        .blob::before, .blob::after {
          animation: blobbing-up ${animationDuration}s ease forwards;
          animation-delay: ${passedCycles*cycleTime/1000 + delta}s;
        }
      `;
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

  // Imposta un intervallo che si ripete ogni secondo
  studying = setInterval(studyTimer, 1000);
});