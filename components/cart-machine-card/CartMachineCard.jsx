import { useRouter } from 'next/router'
import styles from './CartMachineCard.module.scss'

const PLACEHOLDER_IMAGE = '/images/machine_placeholder.png'

export default function CartMachineCard({ item, onRemove, onCheckout }) {
  const router = useRouter()

  const handleView = () => {
    router.push(`/configurator/${item.id}`)
  }

  return (
    <div className={styles.machineCard}>
      <img
        src={item.image || PLACEHOLDER_IMAGE}
        alt={item.model}
        className={styles.machineImage}
        onError={(e) => (e.currentTarget.src = PLACEHOLDER_IMAGE)}
      />

      <div className={styles.machineContent}>
        <div className={styles.machineType}>{item.type || 'Станок с ЧПУ'}</div>
        <div className={styles.machineModel}>{item.model}</div>

        {/* Параметры и опции */}
        {item.selectedOptions?.length > 0 && (
          <>
          <div className={styles.specTitle}>Опции:</div>
          <div className={styles.machineSpecs}>
            {item.selectedOptions.map((opt, i) => (
              <div key={i} className={styles.specItem}>
                <span className={styles.specValue}>{opt}</span>
              </div>
            ))}
          </div>
          </>
        )}

        <div className={styles.machinePrice}>
          {item.totalFormatted || `${item.totalCNY?.toLocaleString()} CNY`}
        </div>

        <div className={styles.machineActions}>
          <button
            className={`${styles.btn} ${styles.btnPrimary}`}
            onClick={() => onCheckout?.(item)}
          >
            Оформить заказ
          </button>

          <button
            className={`${styles.btn} ${styles.btnOutline}`}
            onClick={handleView}
          >
            Подробнее
          </button>

          <button
            className={`${styles.btn} ${styles.btnDanger}`}
            onClick={() => onRemove?.(item.id)}
          >
            Удалить
          </button>
        </div>
      </div>
    </div>
  )
}
