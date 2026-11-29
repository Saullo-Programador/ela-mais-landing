import './StepCard.css';

export default function StepCard({ number, title, text }) {
  return (
    <li className="step-card">
      <span className="step-card__number" aria-hidden="true">
        {number}
      </span>
      <div>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </li>
  );
}
