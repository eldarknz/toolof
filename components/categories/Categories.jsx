import Link from 'next/link';
import styles from './Categories.module.scss';

const categories = [
  { icon: '⚙️', title: 'Токарные' },
  { icon: '🔧', title: 'Фрезерные' },
  { icon: '✨', title: 'Шлифовальные' },
  { icon: '🔩', title: 'Сверлильные' },
  { icon: '🤖', title: 'С ЧПУ' },
  { icon: '📏', title: 'Координатно-измерительные' },
  { icon: '⚡', title: 'Электроэрозионные' },
  { icon: '🔄', title: 'Зубообрабатывающие' },
];

export default function Categories() {
  return (
    <section className={styles.categories}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Категории станков</h2>

        <div className={styles.categoriesGrid}>
          {categories.map(({ icon, title }) => (
            <Link
              href={{
                pathname: '/podbor',
                query: { category: title },
              }}
              key={title}
              className={styles.categoryCard}
            >
              <div className={styles.categoryCard__icon}>{icon}</div>
              <h3 className={styles.categoryCard__title}>{title}</h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
