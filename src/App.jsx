import { useState, useEffect } from "react";
import Board from "./components/Board";
import UrgentTasks from "./components/Urgenttasks";
import "./App.css";

export const daysUntil = (d) =>
  Math.ceil(
    (new Date(d) - new Date(new Date().toISOString().slice(0, 10))) / 864e5
  );

const DEFAULTS = ["Design wireframes", "Set up repository", "Write documentation", "Create component library",]
  .map((name) => ({ name, date: null }));

const getLocal = (key, fallback) =>
  JSON.parse(localStorage.getItem(key)) || fallback;

export default function App() {
  const [todo, setTodo] = useState(() => getLocal("todo", DEFAULTS));
  const [doing, setDoing] = useState(() => getLocal("doing", []));
  const [done, setDone] = useState(() => getLocal("done", []));

  useEffect(() => {
    localStorage.setItem("todo", JSON.stringify(todo));
    localStorage.setItem("doing", JSON.stringify(doing));
    localStorage.setItem("done", JSON.stringify(done));
  }, [todo, doing, done]);

  const addTask = (name, date) =>
    setTodo((p) => [...p, { name, date: date || null }]);

  const startDoing = (name) => {
    const task = todo.find((t) => t.name === name);

    setTodo((p) => p.filter((t) => t.name !== name));
    setDoing((p) => [task, ...p]);
  };

  const markDone = (name) => {
    setDoing((p) => p.filter((t) => t.name !== name));
    setDone((p) => [name, ...p]);
  };

  const moveBack = (name) => {
    const task = doing.find((t) => t.name === name);
    setDoing((p) => p.filter((t) => t.name !== name));
    setTodo((p) => [...p, task]);
  };

  const doneClick = (name) => {
    setDone((p) => p.filter((n) => n !== name));

    if (confirm("OK = Move back   Cancel = Remove from board")) {
      setTodo((p) => [...p, { name, date: null }]);
    }
  };

  const destroyTask = (name) => {
    setTodo((p) => p.filter((t) => t.name !== name));
    setDoing((p) => p.filter((t) => t.name !== name));
  };

  return (
    <div className="app">
      <header className="topbar">
        <h1>Kanban Board</h1>
      </header>

      <div className="stats">
        {[
          ["To Do", todo.length, "p"],
          ["Doing", doing.length, "b"],
          ["Done", done.length, "g"],
        ].map(([l, v, c]) => (
          <div key={l} className="stat">
            <span className="sl">{l}</span>
            <span className={`sv ${c}`}>{v}</span>
          </div>
        ))}
      </div>

      <Board
        todo={todo}
        doing={doing}
        done={done}
        onAdd={addTask}
        onStart={startDoing}
        onDone={markDone}
        onBack={moveBack}
        onDoneClick={doneClick}
      />

      <UrgentTasks
        allTasks={[...todo, ...doing]}
        onDestroy={destroyTask}
      />
    </div>
  );
}