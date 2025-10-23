import styles from './SelectionInfo.module.scss';

export default function SelectionInfo({ total, filtered }) {
  const hasFilters = filtered < total;

  return (
    <div className={styles.selectionInfo}>
      {hasFilters ? (
        <>
          Найдено <strong>{filtered}</strong> из <strong>{total}</strong> станков по выбранным параметрам.
        </>
      ) : (
        <>
          В системе загружено <strong>{total}</strong> станков. Выберите параметры для фильтрации.
        </>
      )}
    </div>
  );
}
