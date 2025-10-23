import Link from 'next/link';
import styles from './Footer.module.scss';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footer__container}>
        <div className={styles.footer__col}>
          <h4>О компании</h4>
          <ul className={styles.footer__links}>
            <li><Link href="#">О нас</Link></li>
            <li><Link href="#">Вакансии</Link></li>
            <li><Link href="#">Рекламодателям</Link></li>
            <li><Link href="#">Партнёрская программа</Link></li>
          </ul>
        </div>

        <div className={styles.footer__col}>
          <h4>Помощь</h4>
          <ul className={styles.footer__links}>
            <li><Link href="#">Как купить станок?</Link></li>
            <li><Link href="#">Вопросы и ответы</Link></li>
            <li><Link href="#">Техническая поддержка</Link></li>
            <li><Link href="#">Условия использования</Link></li>
          </ul>
        </div>

        <div className={styles.footer__col}>
          <h4>Контакты</h4>
          <ul className={styles.footer__links}>
            <li><a href="tel:+74951234567">+7 (495) 123-45-67</a></li>
            <li><a href="mailto:info@toolof.ru">info@toolof.ru</a></li>
            <li><Link href="#">111396, г. Москва, ул. Алексея Дикого, 18Б</Link></li>
          </ul>
        </div>
      </div>

      <div className={styles.footer__bottom}>
        <p>© 2025 TOOLOF.RU — Купить станок с ЧПУ проще, чем шуруповёрт. Все права защищены.</p>
      </div>
    </footer>
  );
}
