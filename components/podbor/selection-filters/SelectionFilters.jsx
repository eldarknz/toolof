import { useState, useMemo } from 'react';
import { equipmentTree, machineTypes, accuracyOptions } from '@/data/machinesData';
import styles from './SelectionFilters.module.scss';

export default function SelectionFilters({ machines = [], onFilterChange, onReset }) {
  const [selection, setSelection] = useState({
    controlType: null,
    mainGroup: null,
    machineType: null,
    accuracy: null,
  });

  // 🔹 Доступные значения (кроме controlType — он всегда активен)
  const availableValues = useMemo(() => {
    const res = {
      mainGroups: new Set(),
      machineTypes: new Set(),
      accuracies: new Set(),
    };

    machines.forEach((m) => {
      if (
        (!selection.controlType || m.controlType === selection.controlType) &&
        (!selection.mainGroup || m.mainGroup === selection.mainGroup) &&
        (!selection.machineType || m.machineType === selection.machineType)
      ) {
        res.mainGroups.add(m.mainGroup);
        res.machineTypes.add(m.machineType);
        res.accuracies.add(m.accuracy);
      }
    });

    return res;
  }, [machines, selection]);

  const handleSelect = (key, value) => {
    if (selection[key] === value) return;

    const next = { ...selection, [key]: value };

    // Сброс зависимых фильтров
    if (key === 'controlType') {
      next.mainGroup = null;
      next.machineType = null;
      next.accuracy = null;
    } else if (key === 'mainGroup') {
      next.machineType = null;
      next.accuracy = null;
    } else if (key === 'machineType') {
      next.accuracy = null;
    }

    setSelection(next);
    onFilterChange(next);
  };

  const handleReset = () => {
    const cleared = { controlType: null, mainGroup: null, machineType: null, accuracy: null };
    setSelection(cleared);
    onReset?.();
  };

  return (
    <>
      <button className={styles.resetBtn} onClick={handleReset}>
        Сбросить фильтры
      </button>

      <div className={styles.selectionSystem}>
        {/* 1. Тип управления (всегда активен) */}
        <div className={styles.column}>
          <div className={styles.columnTitle}>1. Тип управления</div>
          <ul className={styles.optionList}>
            {Object.entries(equipmentTree).map(([key, item]) => (
              <li
                key={key}
                className={`${styles.optionItem} ${
                  selection.controlType === key ? styles.selected : ''
                }`}
                onClick={() => handleSelect('controlType', key)}
              >
                {item.name}
              </li>
            ))}
          </ul>
        </div>

        {/* 2. Основная группа */}
        <div className={styles.column}>
          <div className={styles.columnTitle}>2. Основная группа</div>
          <ul className={styles.optionList}>
          {selection.controlType && equipmentTree[selection.controlType]?.groups ? (
            Object.entries(equipmentTree[selection.controlType].groups).map(([k, v]) => {
                const disabled = !availableValues.mainGroups.has(k);
                return (
                  <li
                    key={k}
                    className={`${styles.optionItem} ${
                      selection.mainGroup === k ? styles.selected : ''
                    } ${disabled ? styles.disabled : ''}`}
                    onClick={() => !disabled && handleSelect('mainGroup', k)}
                  >
                    {v}
                  </li>
                );
              })
            ) : (
              <li className={styles.emptyState}>Выберите тип управления</li>
            )}
          </ul>
        </div>

        {/* 3. Тип станка */}
        <div className={styles.column}>
          <div className={styles.columnTitle}>3. Тип станка</div>
          <ul className={styles.optionList}>
            {selection.mainGroup ? (
              Object.entries(machineTypes[selection.mainGroup] || machineTypes.default).map(
                ([k, v]) => {
                  const disabled = !availableValues.machineTypes.has(k);
                  return (
                    <li
                      key={k}
                      className={`${styles.optionItem} ${
                        selection.machineType === k ? styles.selected : ''
                      } ${disabled ? styles.disabled : ''}`}
                      onClick={() => !disabled && handleSelect('machineType', k)}
                    >
                      {v}
                    </li>
                  );
                }
              )
            ) : (
              <li className={styles.emptyState}>Выберите основную группу</li>
            )}
          </ul>
        </div>

        {/* 4. Точность */}
        <div className={styles.column}>
          <div className={styles.columnTitle}>4. Точность</div>
          <ul className={styles.optionList}>
            {selection.machineType ? (
              Object.entries(accuracyOptions).map(([k, v]) => {
                const disabled = !availableValues.accuracies.has(k);
                return (
                  <li
                    key={k}
                    className={`${styles.optionItem} ${
                      selection.accuracy === k ? styles.selected : ''
                    } ${disabled ? styles.disabled : ''}`}
                    onClick={() => !disabled && handleSelect('accuracy', k)}
                  >
                    {v}
                  </li>
                );
              })
            ) : (
              <li className={styles.emptyState}>Выберите тип станка</li>
            )}
          </ul>
        </div>
      </div>
    </>
  );
}
