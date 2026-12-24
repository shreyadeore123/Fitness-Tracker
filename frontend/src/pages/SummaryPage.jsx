
import React, { useEffect, useState } from 'react';
import {
  fetchActivitySummary,
  fetchHealthTrends,
  fetchWorkoutSummary,
} from '../api/stats';

const SummaryPage = () => {
  const [workouts, setWorkouts] = useState(null);
  const [activity, setActivity] = useState(null);
  const [health, setHealth] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setError(null);
      setLoading(true);

      try {
        const [w, a, h] = await Promise.all([
          fetchWorkoutSummary(),
          fetchActivitySummary(),
          fetchHealthTrends(),
        ]);

        if (w.error || a.error || h.error) {
          setError(
            w.error?.message ||
            a.error?.message ||
            h.error?.message ||
            'Unable to load summary.'
          );
        } else {
          setWorkouts(w.data);
          setActivity(a.data);
          setHealth(h.data);
        }
      } catch {
        setError('Unable to load your summary. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    void load();
  }, []);

  return (
    <section className="summary-page">
      <header className="summary-header">
        <div>
          <span className="summary-eyebrow">FITNESS TRACKER / OVERVIEW</span>
          <h1>Your Fitness Summary</h1>
          <p>
            A complete overview of your workouts, daily activity and health.
          </p>
        </div>

        <div className="summary-header-icon">▤</div>
      </header>

      {error && <div className="summary-alert">{error}</div>}

      {loading ? (
        <div className="summary-loading">Gathering your fitness stats...</div>
      ) : (
        <>
          <div className="summary-section-heading">
            <div>
              <h2>Your health at a glance</h2>
              <p>Insights based on your recorded information.</p>
            </div>
            <span className="summary-live-tag">● Updated</span>
          </div>

          <div className="summary-grid">
            <article className="summary-card">
              <div className="summary-card-top">
                <div className="summary-icon summary-workout-icon">✦</div>
                <span>WORKOUTS</span>
              </div>

              <p className="summary-label">Total workouts</p>
              <h3>{workouts?.total_workouts ?? 0}</h3>
              <p className="summary-description">Sessions completed</p>

              <div className="summary-divider" />

              <div className="summary-mini-stats">
                <div>
                  <span>Duration</span>
                  <strong>{workouts?.total_duration ?? 0} min</strong>
                </div>
                <div>
                  <span>Calories</span>
                  <strong>{workouts?.total_calories ?? 0} kcal</strong>
                </div>
              </div>
            </article>

            <article className="summary-card">
              <div className="summary-card-top">
                <div className="summary-icon summary-activity-icon">◷</div>
                <span>ACTIVITY</span>
              </div>

              <p className="summary-label">Total steps</p>
              <h3>{(activity?.total_steps ?? 0).toLocaleString()}</h3>
              <p className="summary-description">Steps recorded</p>

              <div className="summary-divider" />

              <div className="summary-mini-stats">
                <div>
                  <span>Daily average</span>
                  <strong>{Math.round(activity?.avg_steps ?? 0).toLocaleString()}</strong>
                </div>
                <div>
                  <span>Calories</span>
                  <strong>{activity?.total_calories ?? 0} kcal</strong>
                </div>
              </div>
            </article>

            <article className="summary-card">
              <div className="summary-card-top">
                <div className="summary-icon summary-health-icon">♡</div>
                <span>HEALTH</span>
              </div>

              <p className="summary-label">Average weight</p>
              <h3>
                {health?.avg_weight
                  ? `${health.avg_weight.toFixed(1)}`
                  : '—'}
                <span>{health?.avg_weight ? ' kg' : ''}</span>
              </h3>
              <p className="summary-description">Based on your health records</p>

              <div className="summary-divider" />

              <div className="summary-mini-stats">
                <div>
                  <span>Heart rate</span>
                  <strong>
                    {health?.avg_heart_rate
                      ? `${Math.round(health.avg_heart_rate)} bpm`
                      : '—'}
                  </strong>
                </div>
                <div>
                  <span>Health records</span>
                  <strong>{health?.total_records ?? 0}</strong>
                </div>
              </div>
            </article>
          </div>

          <div className="summary-footer-card">
            <div className="summary-footer-icon">✦</div>
            <div>
              <strong>Your journey, your progress.</strong>
              <p>
                Keep tracking your daily activity and health metrics.
                Small consistent efforts build better habits.
              </p>
            </div>
          </div>
        </>
      )}
    </section>
  );
};

export default SummaryPage;
