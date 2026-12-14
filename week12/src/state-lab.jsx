import { useMemo, useState } from 'react';

/* Week 12.1 вЂ” React State (useState)
   The four practice tasks from the lecture, each in its own card.
   The shopping-cart homework lives below in main.jsx. */

function ToggleDetail() {
  const [visible, setVisible] = useState(false);

  return (
    <div className="lab-demo toggle-demo">
      <button type="button" onClick={() => setVisible((value) => !value)}>
        {visible ? 'Hide details' : 'Show details'}
      </button>
      {visible && (
        <p>
          React state enables dynamic interfaces without reloading the page:
          toggling this paragraph re-renders only this component.
        </p>
      )}
    </div>
  );
}

function TaskList() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Read the useState notes' },
    { id: 2, text: 'Build the shopping cart' },
  ]);
  const [input, setInput] = useState('');
  const [nextId, setNextId] = useState(3);

  function addTask(event) {
    event.preventDefault();
    const text = input.trim();
    if (!text) return;
    setTasks((current) => [...current, { id: nextId, text }]);
    setNextId((value) => value + 1);
    setInput('');
  }

  function removeTask(id) {
    setTasks((current) => current.filter((task) => task.id !== id));
  }

  return (
    <div className="lab-demo task-demo">
      <form onSubmit={addTask}>
        <label className="sr-only" htmlFor="task-input">New task</label>
        <input
          id="task-input"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="New task"
          maxLength={70}
        />
        <button type="submit">Add</button>
      </form>
      <p className="task-count">{tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}</p>
      {tasks.length === 0 ? (
        <p className="lab-empty">The list is empty. Add the first task.</p>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id}>
              <span>{task.text}</span>
              <button type="button" onClick={() => removeTask(task.id)} aria-label={`Remove ${task.text}`}>
                <span aria-hidden="true">&times;</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function PlayerScore({ name, score, onIncrement, onDecrement }) {
  return (
    <div className="player-score">
      <div>
        <span>{name}</span>
        <strong>{score}</strong>
      </div>
      <div>
        <button type="button" onClick={onDecrement} aria-label={`Decrease ${name} score`}>&minus;</button>
        <button type="button" onClick={onIncrement} aria-label={`Increase ${name} score`}>+</button>
      </div>
    </div>
  );
}

function ScoreBoard() {
  // State is lifted here so both players and the total share one source of truth.
  const [playerOne, setPlayerOne] = useState(0);
  const [playerTwo, setPlayerTwo] = useState(0);
  const total = playerOne + playerTwo;

  return (
    <div className="lab-demo scoreboard-demo">
      <PlayerScore
        name="Player 1"
        score={playerOne}
        onIncrement={() => setPlayerOne((value) => value + 1)}
        onDecrement={() => setPlayerOne((value) => value - 1)}
      />
      <PlayerScore
        name="Player 2"
        score={playerTwo}
        onIncrement={() => setPlayerTwo((value) => value + 1)}
        onDecrement={() => setPlayerTwo((value) => value - 1)}
      />
      <p className="score-total">Total <strong>{total}</strong></p>
    </div>
  );
}

function CounterHistory() {
  // One state object keeps count and history in sync, so quick clicks
  // cannot read a stale count between renders.
  const [state, setState] = useState({ count: 0, history: [0] });

  const commit = (next) => {
    setState((previous) => {
      const value = typeof next === 'function' ? next(previous.count) : next;
      return {
        count: value,
        history: [...previous.history, value].slice(-5),
      };
    });
  };

  const undo = () => {
    setState((previous) => {
      if (previous.history.length < 2) return previous;
      const history = previous.history.slice(0, -1);
      return { count: history[history.length - 1], history };
    });
  };

  return (
    <div className="lab-demo counter-demo">
      <p className="counter-value" aria-live="polite">{state.count}</p>
      <div className="counter-actions">
        <button type="button" onClick={() => commit((value) => value - 1)}>&minus;1</button>
        <button type="button" onClick={() => commit((value) => value + 1)}>+1</button>
        <button type="button" onClick={() => commit(0)}>Reset</button>
        <button type="button" onClick={undo} disabled={state.history.length < 2}>Undo</button>
      </div>
      <p className="counter-history">
        History <code>[{state.history.join(', ')}]</code>
      </p>
      <small>Keeps the last five values; Undo returns to the previous entry.</small>
    </div>
  );
}

function LabCard({ number, title, task, note, children }) {
  return (
    <article className="lab-card">
      <div className="lab-card-head">
        <span className="lab-card-number">{number}</span>
        <div>
          <p className="lab-card-kicker">{task}</p>
          <h2>{title}</h2>
        </div>
      </div>
      {note && <p className="lab-card-note">{note}</p>}
      {children}
    </article>
  );
}

export default function StateLab() {
  const completed = useMemo(() => 4, []);

  return (
    <section className="state-lab" id="exercises" aria-labelledby="lab-title">
      <div className="lab-intro">
        <p className="lab-kicker">WEEK 12.1 В· MONDAY В· USESTATE</p>
        <h1 id="lab-title">State, held in one place.</h1>
        <p className="lab-lede">
          Four small interfaces, one hook. Each card is the lecture task rebuilt as a
          working component вЂ” toggle visibility, own a list, lift state to a parent,
          and keep a short history for undo.
        </p>
        <p className="lab-progress"><strong>{completed}</strong> of 4 practice tasks В· 1 challenge В· 1 homework</p>
      </div>

      <div className="lab-grid">
        <LabCard
          number="E1"
          task="Practice 1"
          title="Toggle visibility"
          note="Boolean state flips between two labels and shows the paragraph only when true."
        >
          <ToggleDetail />
        </LabCard>

        <LabCard
          number="E2"
          task="Practice 2"
          title="Add & remove tasks"
          note="An array in state: adding spreads a new item, removing filters by id."
        >
          <TaskList />
        </LabCard>

        <LabCard
          number="E3"
          task="Practice 3"
          title="Lift state up"
          note="The parent ScoreBoard owns both scores; children receive values and callbacks."
        >
          <ScoreBoard />
        </LabCard>

        <LabCard
          number="C1"
          task="Code challenge"
          title="Counter with history"
          note="Two state variables: the count and the last five values. Undo walks the history back."
        >
          <CounterHistory />
        </LabCard>
      </div>
    </section>
  );
}

