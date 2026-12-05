export type TimerState = {
  status: 'idle' | 'running' | 'paused' | 'done';
  type: 'study' | 'break';
  studyDuration: number; // ms
  breakDuration: number; // ms
  data: number; // running -> end timestamp, paused -> remaining time in seconds
  repeatsLeft: number;
};

export type TimerSession = {
  studyTime: number; // mins
  breakTime: number; // mins
  numRepeats: number;
}
