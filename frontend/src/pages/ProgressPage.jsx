
import React, { useEffect, useState } from 'react';
import {
  fetchActivityProgress,
  fetchWorkoutProgress,
} from '../api/stats';

const ProgressPage = () => {
  const [workouts, setWorkouts] = useState(null);
  const [activity, setActivity] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setError(null);
      setLoading(true);

      try {
        const [w, a] = await Promise.all([
          fetchWorkoutProgress(),
          fetchActivityProgress(),
        ]);

        if (w.error || a.error) {
          setError(
            w.error?.message ??
            a.error?.message ??
            'Unable to load progress.'
          );
        } else {
          setWorkouts(w.data);
          setActivity(a.data);
        }
      } catch {
        setError('Unable to load progress. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    void load();
  }, []);

  return (
    <section className="progress-page">
      <header className="progress-header">
        <div>
          <span className="progress-eyebrow">FITNESS TRACKER / YOUR JOURNEY</span>
          <h1>Your Progress</h1>
          <p>
            Every workout and every step takes you closer to your fitness goals.
          </p>
        </div>

        <div className="progress-header-icon">↗</div>
      </header>

      {error && <div className="progress-alert">{error}</div>}

      {loading ? (
        <div className="progress-loading">Loading your progress...</div>
      ) : (
        <>
          <div className="progress-section-title">
            <div>
              <h2>Your fitness overview</h2>
              <p>A summary of your recorded activities.</p>
            </div>
          </div>

          <div className="progress-grid">
            <article className="progress-card">
              <div className="progress-card-top">
                <div className="progress-icon workout-icon">✦</div>
                <span className="progress-tag">WORKOUTS</span>
              </div>

              <p className="progress-label">Total workouts</p>

              <h3>
                {workouts?.total_workouts ?? 0}
                <span> sessions</span>
              </h3>

              <div className="progress-divider" />

              <div className="progress-details">
                <div>
                  <span>Total duration</span>
                  <strong>{workouts?.total_duration ?? 0} min</strong>
                </div>
                <div>
                  <span>Calories burned</span>
                  <strong>{workouts?.total_calories ?? 0} kcal</strong>
                </div>
              </div>

              {!workouts && (
                <p className="progress-empty-note">
                  Log workouts to start tracking your progress.
                </p>
              )}
            </article>

            <article className="progress-card">
              <div className="progress-card-top">
                <div className="progress-icon activity-icon">◷</div>
                <span className="progress-tag">DAILY ACTIVITY</span>
              </div>

              <p className="progress-label">Total steps</p>

              <h3>
                {(activity?.total_steps ?? 0).toLocaleString()}
                <span> steps</span>
              </h3>

              <div className="progress-divider" />

              <div className="progress-details">
                <div>
                  <span>Calories burned</span>
                  <strong>{activity?.total_calories ?? 0} kcal</strong>
                </div>
                <div>
                  <span>Activity tracking</span>
                  <strong>{activity ? 'Active' : 'Not started'}</strong>
                </div>
              </div>

              {!activity && (
                <p className="progress-empty-note">
                  Add daily activity records to see your progress.
                </p>
              )}
            </article>
          </div>

          <div className="progress-tip">
            <div className="progress-tip-icon">✦</div>
            <div>
              <strong>Keep moving forward!</strong>
              <p>
                Consistency matters more than perfection. Keep recording your
                workouts and daily activity.
              </p>
            </div>
          </div>
        </>
      )}
    </section>
  );
};

export default ProgressPage;
