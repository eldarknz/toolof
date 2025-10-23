import styles from './PodborHeader.module.scss';

export default function PodborHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <h1 className={styles.title}>Система подбора станков TOOLOF</h1>
        <p className={styles.description}>
          Выберите параметры станка последовательно слева направо для подбора оптимальной модели.
        </p>
      </div>
    </header>
  );
}
