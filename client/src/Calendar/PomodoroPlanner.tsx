import { Dayjs } from "dayjs";
import { useRef } from "react";

const savePomPlan = (data: {study: number, cycles: number, rest: number, date: Dayjs}) => {
    localStorage.setItem('pomodoroPlan', JSON.stringify(data));
}

export const getSkippedPom = () => {
  const stored = localStorage.getItem('skippedCycles');
  if (!stored) return undefined;
  
  const n = JSON.parse(stored);
  return n;
}

// TODO delete
export default function PomodoroPlanner() {


}
