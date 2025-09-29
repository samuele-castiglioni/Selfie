import { AxiosInstance } from "axios";
import { Dayjs } from "dayjs";

export{}

declare global {
  interface Window {
    APIHost: AxiosInstance,
    timeMachine: Dayjs | undefined, // this global variable sets the current time used by the application, if undefined use system time
    subscribe: () => Promise<void>;
    broadcast: () => Promise<void>;
    getUserID: () => Promise<string>;
  }
}