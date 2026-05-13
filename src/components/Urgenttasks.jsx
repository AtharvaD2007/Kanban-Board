import { daysUntil } from "../App";

export default function UrgentTasks({ allTasks, onDestroy }) {
  const urgent = allTasks.filter((t) => t.date && daysUntil(t.date) <= 0);

  return (
    <div className="sec">
      <span className="sec-title">Urgent Tasks</span>
      <p className="sec-desc">
          Tasks due today or overdue.{" "}
        
      </p>

      {urgent.length === 0
        ? <p className="empty" style={{ padding: ".8rem 0" }}>You're all clear! </p>
        : <div className="ulist">
            {urgent.map((t) => {
              const days  = daysUntil(t.date);
              const label = days === 0 ? "Due today" : `Overdue ${Math.abs(days)}d`;
              return (
                <div key={t.name} className="ucard">
                  <span className="uname">{t.name}</span>
                  <span className="utag">{label}</span>
                  <button className="dbtn" onClick={() => onDestroy(t.name)}>Destroy </button>
                </div>
              );
            })}
          </div>
      }
    </div>
  );
}