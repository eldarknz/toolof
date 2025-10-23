import styles from './Hero.module.scss';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.hero__container}>
        <h1 className={styles.hero__title}>
          Купить станок с ЧПУ проще, чем шуруповёрт
        </h1>
        <p className={styles.hero__subtitle}>
          Самая большая база станков с ЧПУ, токарных, фрезерных, шлифовальных и других
          от проверенных поставщиков. Найдётся всё!
        </p>

        <form className={styles.searchForm} action="/search" method="GET">
          <select className={styles.searchForm__select} name="category">
            <option value="">Все категории</option>
            <option value="cnc">Станки с ЧПУ</option>
            <option value="turning">Токарные</option>
            <option value="milling">Фрезерные</option>
            <option value="grinding">Шлифовальные</option>
            <option value="drilling">Сверлильные</option>
          </select>

          <input
            type="text"
            className={styles.searchForm__input}
            name="query"
            placeholder="Например, Арматек GCG-1320KB"
          />
          <input
            type="text"
            className={styles.searchForm__input}
            name="price_max"
            placeholder="Бюджет, руб."
          />

          <button type="submit" className={styles.searchForm__submit}>
            Найти
          </button>
        </form>
      </div>
    </section>
  );
}
