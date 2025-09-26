import type { CalendarEvent } from './EventEditor';
import { ConvertEventToIcal } from "./ConvertEventToIcal";

function detectCalendarPlatform() {
  const ua = navigator.userAgent;

  if (/iphone|ipad|ipod/.test(ua)) return "Apple";
  if (/macintosh/.test(ua) && !/(iphone|ipad|ipod)/.test(ua)) return "Apple";
  if (/android/.test(ua)) return "Google";
  if (/windows/.test(ua)) return "Outlook";
  if (/chrome/.test(ua)) return "Google";
  if (/safari/.test(ua)) return "Apple";
  return ""; //idk
}

export const AddToDeviceCalendar = (event : CalendarEvent) => {

    const handleClick = () => {
        const icsFile = ConvertEventToIcal(event).toString();
        const blob = new Blob([icsFile], { type: 'text/calendar;charset=utf-8'}); 
        const url = URL.createObjectURL(blob);

        const a = document.createElement("a");
        a.href = url;
        a.download = "event.ics";
        a.click();

        URL.revokeObjectURL(url);
    }
    
    return <>
        <button onClick={handleClick}>  Add to {detectCalendarPlatform()} calendar </button>
    </>
}