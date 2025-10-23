import { useEffect, useState } from 'react';
import styles from './HistoryPanel.module.scss';

export default function HistoryPanel() {
  const [history, setHistory] = useState([]);

  // Загрузка истории из localStorage
  useEffect(() => {
    const saved = localStorage.getItem('toolofHistory');
    if (saved) setHistory(JSON.parse(saved));

    // Глобальная функция для добавления записи в историю
    window.addToHistory = (machine) => {
      setHistory((prev) => {
        const updated = [machine, ...prev.filter((m) => m.id !== machine.id)].slice(0, 10);
        localStorage.setItem('toolofHistory', JSON.stringify(updated));
        return updated;
      });
    };

    return () => {
      delete window.addToHistory;
    };
  }, []);

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('toolofHistory');
  };

  if (history.length === 0) return null;

  return (
    <div className={styles.historyPanel}>
      <div className={styles.header}>
        <strong>История просмотров:</strong>
        <button className={styles.clearBtn} onClick={clearHistory}>
          Очистить
        </button>
      </div>

      <div className={styles.list}>
        {history.map((item, idx) => (
          <div key={idx} className={styles.item}>
            <img src={item.image} alt={item.model} className={styles.thumb} />
            <div>
              <div className={styles.name}>{item.model}</div>
              <div className={styles.price}>{item.price}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
