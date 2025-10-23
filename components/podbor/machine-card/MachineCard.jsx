import { useRouter } from 'next/router';
import styles from './MachineCard.module.scss';

const PLACEHOLDER_IMAGE = '/images/machine_placeholder.png';

export default function MachineCard({ machine, onCompare }) {
  const router = useRouter();
  const { id, image, model, type, price, specs = {} } = machine;
  const safeImage = image && image.trim() !== '' ? image : PLACEHOLDER_IMAGE;

  const handleView = () => {
    router.push(`/configurator/${id}`);
  };

  return (
    <div className={styles.machineCard} id={id}>
      <img
        src={safeImage}
        alt={model || 'Станок'}
        className={styles.machineImage}
        onError={(e) => (e.currentTarget.src = PLACEHOLDER_IMAGE)}
      />

      <div className={styles.machineContent}>
        <div className={styles.machineType}>{type}</div>
        <div className={styles.machineModel}>{model}</div>

        <div className={styles.machineSpecs}>
          {Object.entries(specs).map(([key, value]) => (
            <div key={key} className={styles.specItem}>
              <span className={styles.specName}>{key}:</span>
              <span className={styles.specValue}>{value}</span>
            </div>
          ))}
        </div>

        <div className={styles.machinePrice}>{price}</div>

        <div className={styles.machineActions}>
          <button
            className={`${styles.btn} ${styles.btnPrimary}`}
            onClick={handleView}
          >
            Подробнее
          </button>

          <button
            className={`${styles.btn} ${styles.btnOutline}`}
            onClick={() => onCompare?.(machine)}
          >
            Сравнить
          </button>
        </div>
      </div>
    </div>
  );
}
