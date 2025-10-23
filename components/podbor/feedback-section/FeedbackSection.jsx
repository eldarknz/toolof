import { useState } from 'react';
import styles from './FeedbackSection.module.scss';

export default function FeedbackSection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    question: '',
    privacy: false,
  });
  const [message, setMessage] = useState('');
  const [isSubmitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.privacy) {
      setMessage('Пожалуйста, подтвердите согласие с политикой конфиденциальности.');
      return;
    }

    setSubmitting(true);
    setMessage('');

    // имитация отправки формы
    setTimeout(() => {
      setSubmitting(false);
      setMessage('✅ Заявка отправлена! Менеджер свяжется с вами в ближайшее время.');
      setFormData({
        name: '',
        phone: '',
        email: '',
        question: '',
        privacy: false,
      });
    }, 1200);
  };

  return (
    <div className={styles.feedbackSection}>
      <h2 className={styles.feedbackTitle}>Не нашли, что искали?</h2>
      <p className={styles.feedbackSubtitle}>
        Отправьте заявку, и наш менеджер свяжется с вами в течение дня.
        Мы поможем выбрать оборудование, которое подойдет именно вам!
      </p>

      <form className={styles.feedbackForm} onSubmit={handleSubmit}>
        <div className={styles.formGroup}>
          <label htmlFor="name" className={styles.formLabel}>Ваше имя</label>
          <input
            type="text"
            id="name"
            name="name"
            className={styles.formInput}
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="phone" className={styles.formLabel}>Номер телефона</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            className={styles.formInput}
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="email" className={styles.formLabel}>Электронная почта</label>
          <input
            type="email"
            id="email"
            name="email"
            className={styles.formInput}
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="question" className={styles.formLabel}>Ваш вопрос</label>
          <textarea
            id="question"
            name="question"
            rows="4"
            className={styles.formInput}
            value={formData.question}
            onChange={handleChange}
            placeholder="Опишите ваши требования к оборудованию..."
          />
        </div>

        <div className={styles.checkboxGroup}>
          <input
            type="checkbox"
            id="privacy"
            name="privacy"
            className={styles.checkbox}
            checked={formData.privacy}
            onChange={handleChange}
            required
          />
          <label htmlFor="privacy" className={styles.checkboxLabel}>
            Согласен с <a href="#">политикой конфиденциальности</a>
          </label>
        </div>

        <button
          type="submit"
          className={styles.submitBtn}
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Отправка...' : 'Отправить заявку'}
        </button>

        {message && <div className={styles.formMessage}>{message}</div>}
      </form>
    </div>
  );
}
