import { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');
  const [stats, setStats] = useState({ streak: 0, level: 1, xp: 0, lastCompletedDate: "" });

  // Helper to get local date in YYYY-MM-DD format (matches backend)
  const todayDate = new Date().toLocaleDateString('en-CA');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const taskRes = await axios.get('http://localhost:5000/api/tasks');
      const statsRes = await axios.get('http://localhost:5000/api/user/stats');
      setTasks(taskRes.data);
      setStats(statsRes.data);
    } catch (err) {
      console.error("Initialization error:", err);
    }
  };

  const addTask = async () => {
    if (!input) return;
    try {
      const res = await axios.post('http://localhost:5000/api/tasks', { text: input });
      setTasks([...tasks, res.data]);
      setInput('');
    } catch (err) {
      console.error("Failed to add quest:", err);
    }
  };

  const toggleTask = async (id) => {
    try {
      const res = await axios.patch(`http://localhost:5000/api/tasks/${id}`);
      setTasks(tasks.map(t => t._id === id ? res.data : t));
    } catch (err) {
      console.error("Failed to toggle quest:", err);
    }
  };

  const claimDailyReward = async () => {
    const activeQuests = tasks.filter(t => !t.isCompleted);
    
    if (tasks.length === 0) {
      alert("Add some quests first, Hero!");
      return;
    }

    if (activeQuests.length > 0) {
      alert("You still have active quests! Finish them first!");
      return;
    }

    try {
      const res = await axios.post('http://localhost:5000/api/user/complete-day');
      setStats(res.data);
      alert("🏆 QUEST COMPLETE! +100 XP");
    } catch (err) {
      alert(err.response?.data?.message || "Error claiming reward");
    }
  };

  // Logic for UI Filtering
  const activeQuests = tasks.filter(t => !t.isCompleted);
  const completedQuests = tasks.filter(t => t.isCompleted);
  const isClaimedToday = stats.lastCompletedDate === todayDate;

  return (
    <div style={{ padding: '40px 20px', maxWidth: '600px', margin: 'auto' }}>
      
      {/* 1. STATS HUD */}
      <section className="nes-container with-title is-dark" style={{ marginBottom: '30px' }}>
        <p className="title">HERO STATS</p>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', padding: '0 10px', fontSize: '12px' }}>
          <p style={{ margin: 0 }}><span className="nes-text is-error">🔥STR:</span> {stats.streak}</p>
          <p style={{ margin: 0 }}><span className="nes-text is-primary">LVL:</span> {stats.level}</p>
          <p style={{ margin: 0 }}><span className="nes-text is-warning">XP:</span> {stats.xp}</p>
        </div>
        <progress className="nes-progress is-primary" value={stats.xp} max={500}></progress>
      </section>

      {/* 2. TASK INPUT */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '30px' }}>
        <input 
          type="text" 
          className="nes-input is-dark" 
          placeholder="New Quest..." 
          value={input}
          style={{ flex: 1, fontSize: '14px' }}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addTask()}
        />
        <button type="button" className="nes-btn is-success" onClick={addTask}>ADD</button>
      </div>

      {/* 3. ACTIVE QUESTS */}
      <section className="nes-container with-title is-dark" style={{ marginBottom: '30px' }}>
        <p className="title">ACTIVE QUESTS</p>
        <div className="lists">
          <ul className="nes-list is-disc" style={{ paddingLeft: '25px', listStyle: 'none' }}>
            {activeQuests.length === 0 ? (
              <p className="nes-text is-disabled" style={{ fontSize: '12px' }}>All quests complete! 🏆</p>
            ) : (
              activeQuests.map(task => (
                <li key={task._id} style={{ marginBottom: '15px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                    <input 
                      type="checkbox" 
                      className="nes-checkbox is-dark" 
                      checked={false} 
                      onChange={() => toggleTask(task._id)}
                    />
                    <span style={{ fontSize: '14px', marginLeft: '10px' }}>{task.text}</span>
                  </label>
                </li>
              ))
            )}
          </ul>
        </div>
      </section>

      {/* 4. COMPLETED QUESTS */}
      {completedQuests.length > 0 && (
        <section className="nes-container with-title is-dark" style={{ marginBottom: '30px', opacity: 0.6 }}>
          <p className="title" style={{ color: '#aaa' }}>COMPLETED</p>
          <ul className="nes-list is-disc" style={{ paddingLeft: '25px', listStyle: 'none' }}>
            {completedQuests.map(task => (
              <li key={task._id} style={{ marginBottom: '10px' }}>
                <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                  <input 
                    type="checkbox" 
                    className="nes-checkbox is-dark" 
                    checked={true} 
                    onChange={() => toggleTask(task._id)}
                  />
                  <span style={{ textDecoration: 'line-through', color: '#888', fontSize: '14px', marginLeft: '10px' }}>
                    {task.text}
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* 5. CLAIM BUTTON */}
      <button 
        className={`nes-btn ${isClaimedToday ? 'is-disabled' : 'is-warning'} is-fullwidth`} 
        style={{ marginTop: '10px', width: '100%' }}
        onClick={claimDailyReward}
        disabled={isClaimedToday}
      >
        {isClaimedToday ? "REWARD CLAIMED" : "CLAIM DAILY REWARD"}
      </button>

    </div>
  );
}

export default App;