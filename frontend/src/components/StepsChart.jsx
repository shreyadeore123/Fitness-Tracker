
import React, { useEffect, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { apiFetch } from '../api/client';

const StepsChart = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    apiFetch('/activities/')
      .then(({ data: rows }) => {
        if (!active) return;

        const list = Array.isArray(rows)
          ? rows
          : rows?.results ?? [];

        const sorted = [...list]
          .sort((a, b) => a.date.localeCompare(b.date))
          .slice(-7);

        setData(
          sorted.map((record) => ({
            day: record.date.slice(5),
            steps: Number(record.steps) || 0,
          }))
        );
      })
      .catch(() => {
        if (active) setData([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="card steps-chart-card">
      <div className="chart-heading">
        <div>
          <h2>Weekly activity</h2>
          <p>Your steps over the last 7 records</p>
        </div>

        <div className="chart-icon">↗</div>
      </div>

      {loading ? (
        <div className="chart-empty">
          Loading activity...
        </div>
      ) : data.length === 0 ? (
        <div className="chart-empty">
          <div className="empty-state-icon">◷</div>
          <p>No activity records yet</p>
          <span>Add daily activity to see your chart.</span>
        </div>
      ) : (
        <>
          <div className="chart-total">
            <strong>
              {data
                .reduce((total, item) => total + item.steps, 0)
                .toLocaleString()}
            </strong>
            <span>Total steps in displayed records</span>
          </div>

          <div className="steps-chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={data}
                margin={{ top: 12, right: 8, left: -18, bottom: 0 }}
              >
                <CartesianGrid
                  stroke="#f0edf6"
                  strokeDasharray="4 4"
                  vertical={false}
                />

                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#9993aa', fontSize: 11 }}
                  dy={10}
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#9993aa', fontSize: 10 }}
                  width={48}
                />

                <Tooltip
                  cursor={{ fill: '#f7f4ff' }}
                  contentStyle={{
                    border: '1px solid #eee8fa',
                    borderRadius: '12px',
                    boxShadow: '0 5px 18px rgba(50,30,90,0.08)',
                    fontSize: '12px',
                  }}
                  formatter={(value) => [
                    `${Number(value).toLocaleString()} steps`,
                    'Activity',
                  ]}
                />

                <Bar
                  dataKey="steps"
                  fill="#8b69df"
                  radius={[7, 7, 0, 0]}
                  maxBarSize={42}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </>
      )}
    </div>
  );
};

export default StepsChart;

