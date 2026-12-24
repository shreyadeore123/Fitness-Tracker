import { apiFetch } from './client';
export async function createWorkout(input) {
    return apiFetch('/workouts/', {
        method: 'POST',
        body: JSON.stringify(input),
    });
}
