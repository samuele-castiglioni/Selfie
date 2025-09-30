import dayjs from 'dayjs';

let events = [];

let plannedDate = undefined;





export const setSkippedCycles = (n) => {
    skippedCycles = n;
}

export const getSkippedCycles = () => {
    return skippedCycles;
}

export const getPomResults = () => {
    const skipped = skippedCycles;
}

export const addPomEvent = (event) => {
    events.push(event);
}

/**
 *  @param {*} eq a function that accepts ut to three arguments and returns a boolean. 
 *      The first argument is a Pomodoro event, the second is its index in the array, the third is the event array.
 *      If not given, returns a copy of the whole array.
 *  @returns an array of events that satisfy the given function
 */  
export const getPomEvents = (eq = (val) => true) => {
    return events.filter(eq);
}

/**
 * @param {*} eq a function that accepts ut to three arguments and returns true when an element is to be deleted. 
 *      The first argument is a Pomodoro event, the second is its index in the array, the third is the event array.
 * 
 * @returns array containing deleted elements
 */
export const deletePomEvents = (eq) => {
    const del = [];
    const newEv = []
    events.forEach((val, i, arr) => {
        if (eq(val, i, arr)){
            del.push(val);
        } else {
            newEv.push(val);
        }
    })
    events = newEv.slice();
    return del.slice();
}