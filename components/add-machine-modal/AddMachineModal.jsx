import { useState } from 'react';
import styles from './AddMachineModal.module.scss';

export default function AddMachineModal({ isOpen, onClose, onConfirm }) {
  const [path, setPath] = useState('');

  if (!isOpen) return null;

  const handleSubmit = () => {
    if (!path.trim()) {
      alert('Пожалуйста, укажите путь к файлу конфигуратора');
      return;
    }
    onConfirm(path.trim());
    setPath('');
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className={styles.modal} onClick={handleOverlayClick}>
      <div className={styles.modal__content}>
        <h3 className={styles.modal__title}>Добавить новый станок</h3>

        <input
          type="text"
          value={path}
          onChange={(e) => setPath(e.target.value)}
          className={styles.modal__input}
          placeholder="Путь к файлу конфигуратора (например, C:\\Users\\...\\VMC1580L.HTML)"
        />

        <div className={styles.modal__buttons}>
          <button className={`${styles.btn} ${styles.btnOutline}`} onClick={onClose}>
            Отмена
          </button>
          <button className={`${styles.btn} ${styles.btnPrimary}`} onClick={handleSubmit}>
            Добавить
          </button>
        </div>
      </div>
    </div>
  );
}
