import React, { useState } from "react";

const Scheduling = () => {
  const [processes, setProcesses] = useState([]);
  const [results, setResults] = useState([]);
  const [gantt, setGantt] = useState([]);

  const sjfNonPreemptive = (procs) => {
    let time = 0;
    let queue = [...procs];
    let completed = [];
    let ganttBlocks = [];

    const idMap = {};
    procs.forEach((p, index) => {
      idMap[p.id] = `P${index + 1}`;
    });

    while (queue.length > 0) {
      const available = queue.filter((p) => p.arrival <= time);

      if (available.length === 0) {
        ganttBlocks.push({
          id: "Idle",
          start: time,
          end: queue[0].arrival,
        });
        time = queue[0].arrival;
        continue;
      }

      const shortest = available.reduce((min, p) =>
        p.burst < min.burst ? p : min
      );

      ganttBlocks.push({
        id: idMap[shortest.id],
        start: time,
        end: time + shortest.burst,
      });

      time += shortest.burst;
      const turnaround = time - shortest.arrival;
      const waiting = turnaround - shortest.burst;

      completed.push({
        ...shortest,
        completion: time,
        turnaround,
        waiting,
      });

      queue = queue.filter((p) => p.id !== shortest.id);
    }

    if (ganttBlocks[0]?.start > 0) {
      ganttBlocks.unshift({
        id: "Idle",
        start: 0,
        end: ganttBlocks[0].start,
      });
    }

    setGantt(ganttBlocks);
    return procs.map((p) => completed.find((c) => c.id === p.id));
  };

  const addProcess = () => {
    const id = document.getElementById("pid").value;
    const arrival = Number(document.getElementById("arrival").value);
    const burst = Number(document.getElementById("burst").value);

    if (!id || isNaN(arrival) || isNaN(burst)) return;

    setProcesses((prev) => [...prev, { id, arrival, burst }]);

    document.getElementById("pid").value = "";
    document.getElementById("arrival").value = "";
    document.getElementById("burst").value = "";
  };

  const handleRun = () => setResults(sjfNonPreemptive(processes));
  const handleReset = () => {
    setProcesses([]);
    setResults([]);
    setGantt([]);
  };

  return (
    <section className="sched-container">
      <h2 className="sched-title">Shortest Job First (SJF) Non-Preemptive</h2>

      <div className="sched-inputs">
        <input id="pid" type="text" placeholder="Process ID" />
        <input id="arrival" type="number" placeholder="Arrival Time" />
        <input id="burst" type="number" placeholder="Burst Time" />

        <button onClick={addProcess} className="btn add">+ Add Task</button>
        <button onClick={handleRun} className="btn run">Run SJF</button>
        <button onClick={handleReset} className="btn reset">Reset All</button>
      </div>

      {processes.length > 0 && (
        <>
          <h3 className="sched-subtitle">Added Processes</h3>
          <table className="sched-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Arrival</th>
                <th>Burst</th>
              </tr>
            </thead>
            <tbody>
              {processes.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.arrival}</td>
                  <td>{p.burst}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}

      {results.length > 0 && (
        <>
          <h3 className="sched-subtitle">SJF Results</h3>
          <table className="sched-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Arrival</th>
                <th>Burst</th>
                <th>Completion</th>
                <th>Turnaround</th>
                <th>Waiting</th>
              </tr>
            </thead>
            <tbody>
              {results.map((r) => (
                <tr key={r.id}>
                  <td>{r.id}</td>
                  <td>{r.arrival}</td>
                  <td>{r.burst}</td>
                  <td className="green">{r.completion}</td>
                  <td className="yellow">{r.turnaround}</td>
                  <td className="red">{r.waiting}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}

      {gantt.length > 0 && (
        <>
          <h3 className="sched-subtitle">Gantt Chart</h3>

          <div className="gantt-container">
            {gantt.map((g, i) => (
              <div key={i} className={`gantt-block ${g.id === "Idle" ? "idle" : ""}`}>
                <strong>{g.id}</strong>
                <div className="gantt-time">
                  {g.start} → {g.end}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
};

export default Scheduling;
