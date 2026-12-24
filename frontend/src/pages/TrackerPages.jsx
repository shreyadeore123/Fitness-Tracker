import React from 'react';
import ResourcePage from '../components/ResourcePage';

export const WorkoutsPage = () => (<ResourcePage title="Workouts" subtitle="Log a session and review your history." endpoint="/workouts/"
  fields={[
    { name: 'date', label: 'Date', type: 'date' },
    { name: 'workout_type', label: 'Workout type', placeholder: 'Run, Yoga, Strength' },
    { name: 'duration', label: 'Duration (min)', type: 'number', min: 1, default: 30 },
    { name: 'calories_burned', label: 'Calories burned', type: 'number', min: 0, default: 200 },
    { name: 'notes', label: 'Notes (optional)', required: false },
  ]}
  columns={[['date', 'Date'], ['workout_type', 'Type'], ['duration', 'Minutes'], ['calories_burned', 'Calories'], ['notes', 'Notes']]}/>);

export const ActivityPage = () => (<ResourcePage title="Daily activity" subtitle="Record your steps and calories for any day." endpoint="/activities/"
  fields={[
    { name: 'date', label: 'Date', type: 'date' },
    { name: 'steps', label: 'Steps', type: 'number', min: 0, default: 5000 },
    { name: 'calories_burned', label: 'Calories burned', type: 'number', min: 0, default: 200 },
  ]}
  columns={[['date', 'Date'], ['steps', 'Steps'], ['calories_burned', 'Calories']]}/>);

export const HealthPage = () => (<ResourcePage title="Health metrics" subtitle="Track weight and heart rate. BMI is calculated for you." endpoint="/health/"
  fields={[
    { name: 'date', label: 'Date', type: 'date' },
    { name: 'weight', label: 'Weight (kg)', type: 'number', min: 2, step: '0.1' },
    { name: 'height', label: 'Height (cm)', type: 'number', min: 50, step: '0.1' },
    { name: 'heart_rate', label: 'Heart rate (bpm, optional)', type: 'number', min: 20, required: false },
  ]}
  columns={[['date', 'Date'], ['weight', 'Weight kg'], ['height', 'Height cm'], ['bmi', 'BMI'], ['heart_rate', 'Heart rate']]}/>);

export const GoalsPage = () => (<ResourcePage title="Goals" subtitle="Set a target for a date range and track progress on the dashboard." endpoint="/goals/"
  fields={[
    { name: 'goal_type', label: 'Goal type', options: [['steps', 'Steps'], ['calories', 'Calories'], ['duration', 'Workout minutes'], ['workouts', 'Workout count']] },
    { name: 'target_value', label: 'Target', type: 'number', min: 1 },
    { name: 'start_date', label: 'Start date', type: 'date' },
    { name: 'end_date', label: 'End date', type: 'date' },
  ]}
  columns={[['goal_type', 'Type'], ['target_value', 'Target'], ['start_date', 'Start'], ['end_date', 'End'], ['status', 'Status']]}/>);
