import styles from './SelectedPath.module.scss';
import { equipmentTree, machineTypes, accuracyOptions } from '@/data/machinesData';

export default function SelectedPath({ selection }) {
  const { controlType, mainGroup, machineType, accuracy } = selection || {};

  // Получаем русские названия
  const getLocalizedValue = (key, value) => {
    if (key === 'controlType') return equipmentTree[value]?.name;
    if (key === 'mainGroup') {
      const parent = equipmentTree[controlType];
      return parent?.groups?.[value];
    }
    if (key === 'machineType') {
      const group = machineTypes[mainGroup] || machineTypes.default;
      return group?.[value];
    }
    if (key === 'accuracy') return accuracyOptions[value];
    return value;
  };

  const parts = [
    controlType && { label: 'Тип управления', key: 'controlType', value: controlType },
    mainGroup && { label: 'Группа', key: 'mainGroup', value: mainGroup },
    machineType && { label: 'Тип станка', key: 'machineType', value: machineType },
    accuracy && { label: 'Точность', key: 'accuracy', value: accuracy },
  ].filter(Boolean);

  const hasSelection = parts.length > 0;

  return (
    <div className={styles.selectedPath}>
      <strong>Выбранный путь:</strong>

      <div className={styles.pathDisplay}>
        {hasSelection ? (
          parts.map((p, idx) => (
            <span key={idx} className={styles.pathItem}>
              {p.label}: {getLocalizedValue(p.key, p.value) || p.value}
            </span>
          ))
        ) : (
          <span className={styles.empty}>Не выбрано</span>
        )}
      </div>
    </div>
  );
}
