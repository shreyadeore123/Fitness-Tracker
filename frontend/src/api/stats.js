import { apiFetch } from './client';
export async function fetchWorkoutSummary() {
    return apiFetch('/workouts/summary/');
}
export async function fetchWorkoutProgress() {
    return apiFetch('/workouts/progress/');
}
export async function fetchActivitySummary() {
    return apiFetch('/activities/summary/');
}
export async function fetchActivityProgress() {
    return apiFetch('/activities/progress/');
}
export async function fetchHealthTrends() {
    return apiFetch('/health/trends/');
}
export async function fetchGoals() {
    return apiFetch('/goals/');
}
