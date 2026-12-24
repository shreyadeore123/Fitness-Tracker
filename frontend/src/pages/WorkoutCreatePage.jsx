import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createWorkout } from '../api/workouts';
const WorkoutCreatePage = () => {
    const navigate = useNavigate();
    const [date, setDate] = useState(() => new Date().toLocaleDateString('en-CA'));
    const [workoutType, setWorkoutType] = useState('');
    const [duration, setDuration] = useState(30);
    const [calories, setCalories] = useState(200);
    const [notes, setNotes] = useState('');
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);
    const [loading, setLoading] = useState(false);
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setSuccess(null);
        setLoading(true);
        const { error: apiError } = await createWorkout({
            date,
            workout_type: workoutType,
            duration: Number(duration),
            calories_burned: Number(calories),
            notes: notes || undefined,
        });
        setLoading(false);
        if (apiError) {
            setError(apiError.fieldErrors ? Object.values(apiError.fieldErrors).flat().join(' ') : apiError.message);
            return;
        }
        setSuccess('Workout created successfully.');
        setTimeout(() => {
            navigate('/', { replace: true });
        }, 800);
    };
    return (<section className="page">
      <header className="page-header">
        <h1 className="page-title">Log a workout</h1>
        <p className="page-subtitle">Capture the basics and we will handle the rest.</p>
      </header>

      <div className="card">
        <div className="stack-lg">
          {error && <div className="alert alert-error">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          <form className="form" onSubmit={handleSubmit}>
            <div className="card-grid">
              <div className="form-field">
                <label className="form-label" htmlFor="date">
                  Date
                </label>
                <input id="date" type="date" className="form-input" value={date} onChange={(e) => setDate(e.target.value)} required/>
              </div>
              <div className="form-field">
                <label className="form-label" htmlFor="workoutType">
                  Workout type
                </label>
                <input id="workoutType" className="form-input" value={workoutType} onChange={(e) => setWorkoutType(e.target.value)} placeholder="e.g. Run, Strength, Yoga" required/>
              </div>
              <div className="form-field">
                <label className="form-label" htmlFor="duration">
                  Duration (minutes)
                </label>
                <input id="duration" className="form-input" type="number" min={1} value={duration} onChange={(e) => setDuration(Number(e.target.value))} required/>
              </div>
              <div className="form-field">
                <label className="form-label" htmlFor="calories">
                  Calories burned
                </label>
                <input id="calories" className="form-input" type="number" min={0} value={calories} onChange={(e) => setCalories(Number(e.target.value))} required/>
              </div>
            </div>

            <div className="form-field">
              <label className="form-label" htmlFor="notes">
                Notes (optional)
              </label>
              <textarea id="notes" className="form-input" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="How did it feel? What should you remember next time?"/>
            </div>

            <div className="justify-between">
              <button className="btn" type="submit" disabled={loading}>
                {loading ? 'Saving…' : 'Save workout'}
              </button>
              <button className="btn-secondary btn" type="button" onClick={() => navigate(-1)}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>);
};
export default WorkoutCreatePage;
