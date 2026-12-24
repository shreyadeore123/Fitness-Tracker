
import React, { useEffect, useState } from 'react';
import StepsChart from '../components/StepsChart';
import {
  fetchActivitySummary,
  fetchGoals,
  fetchHealthTrends,
  fetchWorkoutSummary,
} from '../api/stats';

const DashboardPage = () => {
  const [workoutSummary, setWorkoutSummary] = useState(null);
  const [activitySummary, setActivitySummary] = useState(null);
  const [healthTrends, setHealthTrends] = useState(null);
  const [goals, setGoals] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setError(null);
      setLoading(true);

      try {
        const [w, a, h, g] = await Promise.all([
          fetchWorkoutSummary(),
          fetchActivitySummary(),
          fetchHealthTrends(),
          fetchGoals(),
        ]);

        if (w.error || a.error || h.error || g.error) {
          const authError =
            w.error?.message ||
            a.error?.message ||
            h.error?.message ||
            g.error?.message ||
            'Unable to load dashboard data.';

          setError(authError);
        } else {
          setWorkoutSummary(w.data);
          setActivitySummary(a.data);
          setHealthTrends(h.data);
          setGoals(g.data ?? []);
        }
      } catch {
        setError('Something went wrong while loading dashboard data.');
      } finally {
        setLoading(false);
      }
    };

    void load();
  }, []);

  const today = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <section className="page dashboard-page">
      <header className="dashboard-welcome">
        <div>
          <span className="welcome-label">YOUR FITNESS OVERVIEW</span>
          <h1 className="page-title">Welcome back! 👋</h1>
          <p className="page-subtitle">
            Track your activity, monitor your health and keep moving forward.
          </p>
        </div>

        <div className="dashboard-date">
          <span className="date-icon">▦</span>
          <span>{today}</span>
        </div>
      </header>

      {error && <div className="alert alert-error">{error}</div>}

      {loading ? (
        <div className="card dashboard-loading">
          <div className="loading-dot" />
          <p className="muted">Loading your fitness data...</p>
        </div>
      ) : (
        <>
          <div className="dashboard-section-heading">
            <div>
              <h2>Today's overview</h2>
              <p>Your recent fitness statistics</p>
            </div>
          </div>

          <div className="dashboard-stat-grid">
            <div className="card stat-card">
              <div className="stat-card-top">
                <div className="stat-icon purple-icon">✦</div>
                <span className="stat-period">Last 30 days</span>
              </div>

              <p className="stat-label">Total workouts</p>

              <div className="stat-value">
                {workoutSummary?.total_workouts ?? '—'}
              </div>

              <p className="stat-description">
                {workoutSummary
                  ? `${workoutSummary.total_duration} min • ${workoutSummary.total_calories} kcal`
                  : 'Workout statistics unavailable'}
              </p>
            </div>

            <div className="card stat-card">
              <div className="stat-card-top">
                <div className="stat-icon blue-icon">◷</div>
                <span className="stat-period">Last 7 days</span>
              </div>

              <p className="stat-label">Total steps</p>

              <div className="stat-value">
                {activitySummary
                  ? activitySummary.total_steps.toLocaleString()
                  : '—'}
              </div>

              <p className="stat-description">
                {activitySummary
                  ? `Avg ${Math.round(activitySummary.avg_steps).toLocaleString()} steps/day • ${activitySummary.total_calories} kcal`
                  : 'Activity statistics unavailable'}
              </p>
            </div>

            <div className="card stat-card">
              <div className="stat-card-top">
                <div className="stat-icon pink-icon">♡</div>
                <span className="stat-period">Health metrics</span>
              </div>

              <p className="stat-label">Average weight</p>

              <div className="stat-value">
                {healthTrends?.avg_weight
                  ? `${healthTrends.avg_weight.toFixed(1)} kg`
                  : '—'}
              </div>

              <p className="stat-description">
                {healthTrends?.avg_heart_rate
                  ? `Average heart rate: ${Math.round(healthTrends.avg_heart_rate)} bpm`
                  : 'Track your health regularly'}
              </p>

              {healthTrends && (
                <span className="stat-footnote">
                  Based on {healthTrends.total_records} health records
                </span>
              )}
            </div>
          </div>

          <div className="dashboard-content-grid">
            <div className="dashboard-chart-column">
              <StepsChart />
            </div>

            <div className="card goals-card">
              <div className="goals-heading">
                <div>
                  <h2>My goals</h2>
                  <p>Keep working towards your targets</p>
                </div>

                <span className="goals-count">{goals.length} active</span>
              </div>

              {goals.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-state-icon">◎</div>
                  <p>No goals added yet</p>
                  <span>Create a goal to start tracking your progress.</span>
                </div>
              ) : (
                <div className="goal-list">
                  {goals.map((goal) => {
                    const progress = Math.min(
                      100,
                      Math.max(0, Number(goal.progress) || 0)
                    );

                    return (
                      <div className="goal-item" key={goal.id}>
                        <div className="goal-info">
                          <div>
                            <h3>
                              {goal.goal_type} goal
                            </h3>
                            <p>
                              Target: {goal.target_value}
                            </p>
                          </div>

                          <strong>{progress}%</strong>
                        </div>

                        <div className="goal-progress-track">
                          <div
                            className="goal-progress-fill"
                            style={{ width: `${progress}%` }}
                          />
                        </div>

                        <div className="goal-footer">
                          <span>
                            {goal.start_date} → {goal.end_date}
                          </span>
                          <span className="goal-status">
                            {goal.status}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </section>
  );
};

export default DashboardPage;
