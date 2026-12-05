import { storage } from 'wxt/utils/storage';
import { TimerSession, TimerState } from './types';

export const MINS_TO_MS = 60 * 1000;

export const DEFAULT_SESSION: TimerSession = {
  studyTime: 25,
  breakTime: 5,
  numRepeats: 4,
};

export const DEFAULT_FALLBACK: TimerState = {
  status: 'idle',
  type: 'study',
  studyDuration: DEFAULT_SESSION.studyTime * MINS_TO_MS,
  breakDuration: DEFAULT_SESSION.breakTime * MINS_TO_MS,
  data: 0,
  repeatsLeft: 4,
};

export const timer = storage.defineItem<TimerState>('local:timer', {
  fallback: DEFAULT_FALLBACK,
});

export const sessionPresets = storage.defineItem<TimerSession[]>(
  'local:timersessions',
  {
    fallback: [DEFAULT_SESSION],
  },
);

// We modify storage instead of state because storage updates the state
export async function resumeTimer() {
  const now = Date.now();
  const state = await timer.getValue();

  if (state.status !== 'paused') return;
  await timer.setValue({
    status: 'running',
    type: state.type,
    data: now + state.data, // time left -> timestamp
    studyDuration: state.studyDuration,
    breakDuration: state.breakDuration,
    repeatsLeft: state.repeatsLeft,
  });
}

export async function startTimer(
  studyTime: number,
  breakTime: number,
  numRepeats: number,
) {
  const now = Date.now();

  await timer.setValue({
    status: 'running',
    type: 'study',
    data: now + studyTime * MINS_TO_MS, // undefined -> timestamp
    studyDuration: studyTime * MINS_TO_MS,
    breakDuration: breakTime * MINS_TO_MS,
    repeatsLeft: numRepeats - 1,
  });
}

export async function pauseTimer() {
  const state = await timer.getValue();

  if (state.status !== 'running') return;
  const now = Date.now();

  await timer.setValue({
    status: 'paused',
    type: state.type,
    data: state.data - now, // timestamp -> time left
    studyDuration: state.studyDuration,
    breakDuration: state.breakDuration,
    repeatsLeft: state.repeatsLeft,
  });
}

export async function resetTimer() {
  const state = await timer.getValue();
  const now = Date.now();

  if (state.type === 'study') {
    // study -> break
    await timer.setValue({
      status: 'paused',
      type: 'break',
      data: state.breakDuration,
      studyDuration: state.studyDuration,
      breakDuration: state.breakDuration,
      repeatsLeft: state.repeatsLeft,
    });
  } else if (state.repeatsLeft > 0) {
    // break -> study
    await timer.setValue({
      status: 'paused',
      type: 'study',
      data: state.studyDuration,
      studyDuration: state.studyDuration,
      breakDuration: state.breakDuration,
      repeatsLeft: state.repeatsLeft - 1,
    });
  } else {
    // Finished session
    await timer.setValue(DEFAULT_FALLBACK);
  }
}

export function sessionExists(
  studyTime: number,
  breakTime: number,
  numRepeats: number,
  sessions: TimerSession[],
): boolean {
  return sessions.some(
    (v) =>
      studyTime === v.studyTime &&
      breakTime === v.breakTime &&
      numRepeats === v.numRepeats,
  );
}

export async function addSession(
  studyTime: number,
  breakTime: number,
  numRepeats: number,
) {
  const sessions = await sessionPresets.getValue();

  // Prevent duplicates
  if (sessionExists(studyTime, breakTime, numRepeats, sessions)) return;

  sessions.push({
    studyTime: studyTime,
    breakTime: breakTime,
    numRepeats: numRepeats,
  });
  await sessionPresets.setValue(sessions);
}

export async function removeSession(index: number) {
  const sessions = await sessionPresets.getValue();
  const newSessions = sessions.filter((_, i) => i !== index);
  await sessionPresets.setValue(newSessions);
}
