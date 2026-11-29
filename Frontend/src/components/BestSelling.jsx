import { useState } from "react";

const GOALS_KEY = "remedios_analytics_goals";
const defaultGoals = [
  { id: "sales", title: "Reach ₱300,000 in sales", done: false },
  { id: "products", title: "Launch the home collection", done: true },
  { id: "orders", title: "Fulfill 400 orders", done: false },
];
const readGoals = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(GOALS_KEY));
    return Array.isArray(saved) ? saved : defaultGoals;
  } catch {
    return defaultGoals;
  }
};
const safePercent = (value, max) => max ? Math.max(0, Math.min(100, value / max * 100)) : 0;

export default function BestSelling({ topProducts = [] }) {
  const items = Array.isArray(topProducts) ? topProducts : [];
  const [goals, setGoals] = useState(readGoals);
  const [goalTitle, setGoalTitle] = useState("");
  const completedGoals = goals.filter((goal) => goal.done).length;
  const saveGoals = (next) => { setGoals(next); localStorage.setItem(GOALS_KEY, JSON.stringify(next)); };
  const addGoal = (event) => {
    event.preventDefault();
    const title = goalTitle.trim();
    if (!title) return;
    saveGoals([...goals, { id: crypto.randomUUID(), title, done: false }]);
    setGoalTitle("");
  };

  return (
    <article className="analytics-card analytics-wide">
      <h2>3.1.1 Best-selling products and monthly goals</h2>
      {items.length ? (
        <ol className="analytics-top-products">
          {items.map((product) => (
            <li key={product.product_id}>
              <span>{product.product_name}</span>
              <strong>{product.units} sold</strong>
              <i><b style={{ width: `${safePercent(product.units, items[0].units)}%` }} /></i>
            </li>
          ))}
        </ol>
      ) : (
        <p>No completed sales for this month yet.</p>
      )}
      <h3>Monthly goals <small>{completedGoals} of {goals.length} complete</small></h3>
      <progress value={completedGoals} max={Math.max(1, goals.length)} aria-label="Monthly goals completed" />
      <ul className="analytics-goals">
        {goals.map((goal) => (
          <li key={goal.id}>
            <label>
              <input type="checkbox" checked={goal.done} onChange={() => saveGoals(goals.map((item) => item.id === goal.id ? { ...item, done: !item.done } : item))} />
              {goal.title}
            </label>
            <button type="button" className="analytics-remove" onClick={() => saveGoals(goals.filter((item) => item.id !== goal.id))} aria-label={`Remove ${goal.title}`}>Remove</button>
          </li>
        ))}
      </ul>
      <form className="analytics-goal-form" onSubmit={addGoal}>
        <input value={goalTitle} onChange={(event) => setGoalTitle(event.target.value)} maxLength={100} placeholder="New monthly goal" aria-label="New monthly goal" />
        <button>Add goal</button>
      </form>
    </article>
  );
}
