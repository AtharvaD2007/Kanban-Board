import { useState, useRef } from "react";
import { daysUntil } from "../App";

function Chip({ date }) {
  if (!date) return null;
  const d = daysUntil(date);
  const [cls, text] =
    d < 0  ? ["over", `Overdue ${Math.abs(d)}d`] :
    d === 0 ? ["warn", "Due today"] :
    d <= 3  ? ["warn", `${d}d left`] :
              ["ok",   `${d}d left`];
  return <span className={`chip ${cls}`}>{text}</span>;
}

function TodoCol({ tasks, onStart, onAdd }) {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const ref = useRef();

  const add = () => {
    if (!name.trim()) return;
    onAdd(name.trim(), date || null);
    setName(""); setDate("");
    ref.current?.focus();
  };

  return (
    <div className="col ct">
      <div className="col-head"><span>To Do</span></div>
      <div style={{ flex: 1 }}>
        {tasks.length === 0 && <p className="empty">All done! </p>}
        {tasks.map((t) => (
          <div key={t.name} className="card" onClick={() => onStart(t.name)}>
            <p className="cname">{t.name}</p>
            <Chip date={t.date} />
            <p className="chint">Click → move to Doing</p>
          </div>
        ))}
      </div>
      <div className="addbox">
        <div className="addrow">
          <input ref={ref} className="inp" value={name} placeholder="Task name..."
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && add()} />
        </div>
        <div className="addrow">
          <input className="dinp" type="date" value={date}
            onChange={(e) => setDate(e.target.value)} title="Optional deadline" />
          <button className="abtn" onClick={add}>+</button>
        </div>
        <p className="ahint">Date optional </p>
      </div>
    </div>
  );
}

function DoingCol({ tasks, onDone, onBack }) {
  return (
    <div className="col cd">
      <div className="col-head"><span>Doing</span></div>
      {tasks.length === 0
        ? <p className="empty">Nothing in progress</p>
        : tasks.map((t) => (
          <div key={t.name} className="card">
            <p className="cname">{t.name}</p>
            <Chip date={t.date} />
            
            <div className="doing-btns">
              <button className="bsm bdone" onClick={() => onDone(t.name)}>✓ Mark done</button>
              <button className="bsm bback" onClick={() => onBack(t.name)}>← Move back</button>
            </div>
          </div>
        ))
      }
    </div>
  );
}

function DoneCol({ tasks, onDoneClick }) {
  return (
    <div className="col dn">
      <div className="col-head"><span>Done</span></div>
      {tasks.length === 0
        ? <p className="empty">No completed tasks yet</p>
        : tasks.map((name) => (
          <div key={name} className="card" onClick={() => onDoneClick(name)}>
            <p className="cname">{name}</p>
            <p className="chint">Click to move back or remove</p>
          </div>
        ))
      }
    </div>
  );
}

export default function Board({ todo, doing, done, onAdd, onStart, onDone, onBack, onDoneClick }) {
  return (
    <div className="board">
      <TodoCol  tasks={todo}  onStart={onStart} onAdd={onAdd} />
      <DoingCol tasks={doing} onDone={onDone}   onBack={onBack} />
      <DoneCol  tasks={done}  onDoneClick={onDoneClick} />
    </div>
  );
}