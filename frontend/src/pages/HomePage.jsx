import { Link } from 'react-router-dom';
import './home.css';

const features = [
  ['🏋️', 'Workouts', 'Log every session with duration, calories and notes.'],
  ['👟', 'Daily activity', 'See your steps and calories for the week.'],
  ['❤️', 'Health', 'Follow your average weight and heart rate.'],
  ['🎯', 'Goals', 'Watch your progress towards each target.'],
];

export default function HomePage() {
  return (
    <div className="home">
      <section className="hero">
        <h1>Small steps. Real progress.</h1>
        <p>Track your workouts, activity and health in one simple dashboard.</p>
        <div className="hero-actions">
          <Link to="/register" className="hero-btn">Get started</Link>
          <Link to="/login" className="hero-btn hero-btn-outline">Sign in</Link>
        </div>
      </section>
      <div className="features">
        {features.map(([icon, title, text]) => (
          <article key={title} className="feature">
            <span>{icon}</span>
            <h2>{title}</h2>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
