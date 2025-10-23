import { useState, useEffect } from 'react';
import { addToCompare } from '@/utils/compareUtils'
import { showToast } from '@/components/toast-container/ToastContainer';
import styles from './ResultsSection.module.scss';
import MachineCard from '../machine-card/MachineCard';

export default function ResultsSection({ machines = [] }) {
  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 12;

  const totalPages = Math.ceil(machines.length / perPage);
  const paginated = machines.slice((currentPage - 1) * perPage, currentPage * perPage);

  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(1);
    }
  }, [machines, totalPages]);

  const handlePrev = () => setCurrentPage((p) => Math.max(1, p - 1));
  const handleNext = () => setCurrentPage((p) => Math.min(totalPages, p + 1));

  const handleView = (machine) => {
    alert(`Открыть подробности о станке: ${machine.model}`);
  };

  return (
    <div className={styles.resultsSection}>
      <h2 className={styles.sectionTitle}>Подходящие станки</h2>
      <div className={styles.resultsCount}>
        {machines.length
          ? `Доступно ${machines.length} станков`
          : 'Нет подходящих станков'}
      </div>

      <div className={styles.machinesGrid}>
        {paginated.map((machine) => (
          <MachineCard
            key={machine.id}
            machine={machine}
            onView={handleView}
            onCompare={() => {
              const added = addToCompare(machine);
              if (added) {
                showToast(`Модель ${machine.model} добавлена в сравнение`, 'success');
              } else {
                showToast(`Модель ${machine.model} уже есть в сравнении`, 'info');
              }
            }}
          />
        ))}
      </div>

      {totalPages > 1 && (
        <div className={styles.pagination}>
          <button
            className={styles.pageBtn}
            onClick={handlePrev}
            disabled={currentPage === 1}
          >
            ← Назад
          </button>
          <span className={styles.pageInfo}>
            Страница {currentPage} из {totalPages}
          </span>
          <button
            className={styles.pageBtn}
            onClick={handleNext}
            disabled={currentPage === totalPages}
          >
            Вперёд →
          </button>
        </div>
      )}
    </div>
  );
}
