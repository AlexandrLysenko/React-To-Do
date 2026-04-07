
import { useState } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [dateValue, setDateValue] = useState('');
  const [filter, setFilter] = useState('all');

  const addTask = () => {
    if (inputValue.trim() === '') return;
    const newTask = {
      id: Date.now(),
      text: inputValue,
      completed: false,
      dueDate: dateValue || null
    };
    setTasks([...tasks, newTask]);
    setInputValue('');
    setDateValue('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const isOverdue = (task) => {
    if (task.completed) return false;
    if (!task.dueDate) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(task.dueDate);
    return due < today;
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    if (filter === 'overdue') return !task.completed && isOverdue(task);
    return true;
  });

  return (
    <div className="container">
      <h1>📋 Мои дела (React)</h1>
      <div className="input-section">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Что нужно сделать?"
        />
        <input
          type="date"
          value={dateValue}
          onChange={(e) => setDateValue(e.target.value)}
        />
        <button onClick={addTask}>➕ Добавить</button>
      </div>

      <div className="filter-section">
        <button className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>Все</button>
        <button className={filter === 'active' ? 'active' : ''} onClick={() => setFilter('active')}>Активные</button>
        <button className={filter === 'completed' ? 'active' : ''} onClick={() => setFilter('completed')}>Выполненные</button>
        <button className={filter === 'overdue' ? 'active' : ''} onClick={() => setFilter('overdue')}>Просроченные</button>
      </div>
       <div className="stats">
       <span>📋 Всего: {tasks.length}</span>
       <span>✅ Выполнено: {tasks.filter(t => t.completed).length}</span>
       <span>⏳ Активные: {tasks.filter(t => !t.completed).length}</span>
      </div>
      <ul>

        {filteredTasks.map((task, idx) => (
        <li key={task.id} className={!task.completed && isOverdue(task) ? 'overdue' : ''}>
       <span className="task-number">{idx + 1}.</span>
       <span className={task.completed ? 'completed' : ''}>{task.text}</span>
       <span className="task-date">
         {task.dueDate ? `📅 ${new Date(task.dueDate).toLocaleDateString('ru-RU')}` : '📅 Без срока'}
       </span>
       <button className="toggle-btn" onClick={() => toggleTask(task.id)}>
       {task.completed ? '↩️ Восстановить' : '✅ Выполнено'}
       </button>
       <button className="delete-btn" onClick={() => deleteTask(task.id)}>🗑️ Удалить</button>
      </li>
       ))}
        


      </ul>
    </div>
  );
}

export default App;