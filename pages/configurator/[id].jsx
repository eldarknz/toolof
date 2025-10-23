import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Layout from '@/components/layout/Layout';
import { generateMachines } from '@/data/machinesData';
import useEmblaCarousel from 'embla-carousel-react';
import MachineGallery from '@/components/machine-gallery/MachineGallery';
import { addToCompare } from '@/utils/compareUtils'
import { showToast } from '@/components/toast-container/ToastContainer';
import { addToCart } from '@/utils/cartUtils';
import styles from './MachineConfigurator.module.scss';

const PLACEHOLDER_IMAGE = '/images/machine_placeholder.png';

const galleryImages = [
  '/images/machines/main.png',
  '/images/machines/angle-view.jpeg',
  '/images/machines/control-panel.jpeg',
  '/images/machines/spindle-closeup.jpeg',
  '/images/machines/atc-detail.jpeg',
  '/images/machines/work-area.jpeg',
];

export default function MachineConfiguratorPage() {
  const router = useRouter();
  const { id } = router.query;

  const [machine, setMachine] = useState(null);
  const [selectedOptions, setSelectedOptions] = useState([]);
  const [currency, setCurrency] = useState('CNY');
  const [vatEnabled, setVatEnabled] = useState(true);
  const [delivery, setDelivery] = useState('full-service');
  const [galleryImage, setGalleryImage] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);
  const [coefficients, setCoefficients] = useState({ base: 1.0, options: 1.0 });
  const [spindleType, setSpindleType] = useState('bt50');
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'center' });

  const exchangeRates = { CNY: 1, RUB: 11.5, USD: 0.14 };
  const vatRate = 0.2;

  useEffect(() => {
    if (!id) return;
  
    let all = [];
    const saved = localStorage.getItem('machines');
    if (saved) {
      all = JSON.parse(saved);
    } else {
      all = generateMachines();
      localStorage.setItem('machines', JSON.stringify(all));
    }
  
    const found = all.find((m) => m.id === id);
    if (found) {
      setMachine(found);
      setGalleryImage(found.image);
    }
  }, [id]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on('select', () => {
      const index = emblaApi.selectedScrollSnap();
      setGalleryImage(galleryImages[index]);
    });
  }, [emblaApi]);

  const formatPrice = (valueCNY) => {
    const converted = valueCNY * exchangeRates[currency];
    return `${converted.toLocaleString('ru-RU', {
      maximumFractionDigits: 0
    })} ${currency}`;
  };

  if (!machine) {
    return (
      <Layout>
        <div className={styles.loading}>Загрузка конфигуратора...</div>
      </Layout>
    );
  }

  const basePrice =(spindleType === 'bt50' ? 355000 : 325000) * coefficients.base;
  const deliveryOptions = {
    'china-warehouse': { name: 'Самовывоз (Китай)', price: 0 },
    'russia-border': { name: 'До границы РФ', price: 55000 },
    'russia-warehouse': { name: 'До склада РФ', price: 110000 },
    'full-service': { name: 'Полный сервис "под ключ"', price: 165000 },
  };
  const optionList = [
    {
      id: 'chip',
      name: 'Цепной конвейер для стружки',
      description: 'Автоматическое удаление стружки из рабочей зоны',
      price: 11000,
      image: '/images/options/chip-conveyor.jpeg',
    },
    {
      id: 'spindle',
      name: 'Шпиндель 12000 об/мин прямой привод + маслоохладитель',
      description: 'Высокоскоростной шпиндель с прямой передачей и системой охлаждения',
      price: 16500,
      image: '/images/options/high-speed-spindle.jpeg',
    },
    {
      id: 'coolant',
      name: 'Подача СОЖ через шпиндель (25 бар)',
      description: 'Эффективное охлаждение и удаление стружки при глубоком сверлении',
      price: 16500,
      image: '/images/options/coolant-system.jpeg',
    },
    {
      id: 'toolset',
      name: 'Система измерения инструмента',
      description: 'Автоматическое измерение длины и износа инструмента',
      price: 38500,
      image: '/images/options/tool-setter.jpeg',
    },
    {
      id: 'probe',
      name: 'Система измерения заготовки',
      description: 'Автоматическое определение положения детали и инструмента',
      price: 60500,
      image: '/images/options/workpiece-probe.jpeg',
    },
    {
      id: 'atc',
      name: 'Расширенный магазин инструментов (30 позиций)',
      description: 'Увеличенная емкость для хранения инструментов',
      price: 27500,
      image: '/images/options/atc-extension.jpeg',
    },
  ];

  const toggleOption = (opt) => {
    setSelectedOptions((prev) =>
      prev.includes(opt.id) ? prev.filter((id) => id !== opt.id) : [...prev, opt.id]
    );
  };

  const deliveryPrice = deliveryOptions[delivery].price;
  const optionsTotal = optionList
    .filter((o) => selectedOptions.includes(o.id))
    .reduce((s, o) => s + o.price, 0);

  const totalCNY =
    (basePrice + optionsTotal * coefficients.options + deliveryPrice) *
    (1 + (vatEnabled ? vatRate : 0));
  const total = Math.round(totalCNY * exchangeRates[currency]);

  return (
    <Layout>
      <div className={styles.container}>
        <header className={styles.header}>
          <a onClick={() => router.push('/podbor')} className={styles.backLink}>
            ← Назад к подбору
          </a>
          <h1>Конфигуратор {machine.model}</h1>
        </header>

        <div className={styles.configurator}>
          {/* Левая часть */}
          <div className={styles.optionsSection}>
            <h2 className={styles.sectionTitle}>Базовая комплектация</h2>
            <div className={styles.optionGroup}>
              <div className={`${styles.optionItem} ${styles.spindleOption}`}>
                <div className={styles.optionInfo}>
                  <img
                    src="/images/machines/main.png"
                    alt="Базовый станок"
                    className={styles.optionImage}
                  />
                  <div className={styles.optionDetails}>
                    <div className={styles.optionName}>Тип шпинделя</div>
                    <div className={styles.optionDescription}>
                      Выберите конус шпинделя для вашего станка
                    </div>
                  </div>
                </div>

                <div className={styles.optionControls}>
                  <div className={styles.optionPrice} id="spindle-price">
                    {formatPrice(spindleType === 'bt50' ? 355000 : 325000)}
                  </div>

                  <div className={styles.radioContainer}>
                    <label>
                      <input
                        type="radio"
                        name="spindle"
                        value="bt50"
                        checked={spindleType === 'bt50'}
                        onChange={() => setSpindleType('bt50')}
                      />{' '}
                      BT50
                    </label>
                    <label style={{ marginLeft: 15 }}>
                      <input
                        type="radio"
                        name="spindle"
                        value="bt40"
                        checked={spindleType === 'bt40'}
                        onChange={() => setSpindleType('bt40')}
                      />{' '}
                      BT40 (–{formatPrice(30000)})
                    </label>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.standardFeatures}>
              <h3>Стандартная комплектация включает:</h3>
              <ul>
                <li>Линейные направляющие HIWIN по осям X/Y/Z</li>
                <li>Кольцевое охлаждение шпинделя</li>
                <li>Защитные кожухи направляющих</li>
                <li>Система автоматической смазки</li>
                <li>Пневматический пистолет</li>
                <li>Автоматический сменщик инструмента на 24 позиции</li>
                <li>Рабочее освещение</li>
                <li>Набор инструментов и ящик для хранения</li>
                <li>Ручной пульт управления</li>
                <li>Руководство по эксплуатации и техническому обслуживанию</li>
              </ul>
            </div>

            <h2 className={styles.sectionTitle}>Дополнительные опции</h2>
            <div className={styles.optionGroup}>
              {optionList.map((opt) => (
                <div key={opt.id} className={styles.optionItem}>
                  <div className={styles.optionInfo}>
                    <img src={opt.image} alt={opt.name} className={styles.optionImage} />
                    <div className={styles.optionDetails}>
                      <div className={styles.optionName}>{opt.name}</div>
                      <div className={styles.optionDescription}>{opt.description}</div>
                    </div>
                  </div>

                  <div className={styles.optionControls}>
                    <div className={styles.optionPrice}>
                    + {formatPrice(opt.price)}
                    </div>
                    <input
                      type="checkbox"
                      checked={selectedOptions.includes(opt.id)}
                      onChange={() => toggleOption(opt)}
                    />
                  </div>
                </div>
              ))}
            </div>

            <h2 className={styles.sectionTitle}>Доставка</h2>
            <select
              className={styles.deliverySelect}
              value={delivery}
              onChange={(e) => setDelivery(e.target.value)}
            >
              {Object.entries(deliveryOptions).map(([key, val]) => (
                <option key={key} value={key}>
                  {val.name} (+{formatPrice(val.price)})
                </option>
              ))}
            </select>

            <h2 className={styles.sectionTitle}>НДС</h2>
            <div className={styles.vatSection}>
              <div className={styles.vatToggle}>
                <input
                  type="checkbox"
                  id="vat-toggle"
                  checked={vatEnabled}
                  onChange={() => setVatEnabled((p) => !p)}
                />
                <label htmlFor="vat-toggle">Включить НДС 20% в стоимость</label>
              </div>
              <p className={styles.vatNote}>
                При включении НДС сумма автоматически добавляется в итоговую стоимость заказа.
              </p>
            </div>


            {isAdmin && (
              <div className={styles.adminPanel}>
                <h3>Панель администратора</h3>
                <div className={styles.coefficients}>
                  <label>
                    Базовая цена:
                    <input
                      type="number"
                      step="0.1"
                      value={coefficients.base}
                      onChange={(e) =>
                        setCoefficients({ ...coefficients, base: parseFloat(e.target.value) })
                      }
                    />
                  </label>
                  <label>
                    Опции:
                    <input
                      type="number"
                      step="0.1"
                      value={coefficients.options}
                      onChange={(e) =>
                        setCoefficients({ ...coefficients, options: parseFloat(e.target.value) })
                      }
                    />
                  </label>
                </div>
              </div>
            )}
          </div>

          {/* Правая часть */}
          <aside className={styles.summarySection}>
            <img
              src={galleryImage || PLACEHOLDER_IMAGE}
              alt={machine.model || 'Станок'}
              className={styles.machineImage}
              onError={(e) => {
                e.currentTarget.src = PLACEHOLDER_IMAGE;
              }}
            />

            <div className={styles.currencySelector}>
              {['CNY', 'RUB', 'USD'].map((cur) => (
                <button
                  key={cur}
                  className={`${styles.currencyBtn} ${
                    currency === cur ? styles.active : ''
                  }`}
                  onClick={() => setCurrency(cur)}
                >
                  {cur}
                </button>
              ))}
            </div>

            <div className={styles.prices}>
              <div className={styles.priceRow}>
                <span>Базовая цена:</span>
                <span>{formatPrice(basePrice)}</span>
              </div>
              <div className={styles.priceRow}>
                <span>Опции:</span>
                <span>{formatPrice(optionsTotal)}</span>
              </div>
              <div className={styles.priceRow}>
                <span>Доставка:</span>
                <span>{formatPrice(deliveryPrice)}</span>
              </div>
              {vatEnabled && (
                <div className={styles.priceRow}>
                  <span>НДС (20%):</span>
                  <span>{formatPrice((basePrice + optionsTotal + deliveryPrice) * vatRate)}</span>
                </div>
              )}
              <div className={`${styles.priceRow} ${styles.total}`}>
                <span>Итого:</span>
                <span>{formatPrice(totalCNY)}</span>
              </div>
            </div>

            {selectedOptions.length > 0 ? (
              <div className={styles.selectedOptions}>
                <h3>Выбранные опции:</h3>
                <ul>
                  {optionList
                    .filter((opt) => selectedOptions.includes(opt.id))
                    .map((opt) => (
                      <li key={opt.id}>
                        <span>{opt.name}</span>
                        <span className={styles.selectedOptionPrice}>
                          {formatPrice(opt.price)}
                        </span>
                      </li>
                    ))}
                </ul>
              </div>
            ) : (
              <div className={styles.selectedOptionsEmpty}>
                Дополнительные опции не выбраны
              </div>
            )}

            <button
              className={styles.btnPrimary}
              onClick={() => {
                const cartItem = {
                  id: machine.id,
                  model: machine.model,
                  image: galleryImage || '/images/machine_placeholder.png',
                  currency,
                  vatEnabled,
                  spindleType,
                  selectedOptions: optionList.filter((opt) =>
                    selectedOptions.includes(opt.id)
                  ).map((opt) => opt.name),
                  delivery,
                  coefficients,
                  totalCNY,
                  totalDisplay: formatPrice(totalCNY),
                  deliveryPrice,
                  optionsTotal,
                  basePrice,
                };

                const added = addToCart(cartItem);

                if (added) {
                  showToast(`Модель ${machine.model} добавлена в корзину`, 'success');
                } else {
                  showToast(`Модель ${machine.model} уже есть в корзине`, 'info');
                }
              }}
            >
              Добавить в корзину
            </button>
            <button
              className={styles.btnOutline}
              onClick={() => {
                showToast('Отправка заявки...', 'info');
                setTimeout(() => {
                  showToast('Заявка на запрос КП отправлена. Менеджер свяжется с вами в ближайшее время.', 'success');
                }, 1200);
              }}
            >
              Запросить КП
            </button>
            <button
              className={`${styles.btnOutline} ${styles.btnCompare}`}
              onClick={() => {
                const added = addToCompare(machine);
                if (added) {
                  showToast(`Модель ${machine.model} добавлена в сравнение`, 'success');
                } else {
                  showToast(`Модель ${machine.model} уже есть в сравнении`, 'info');
                }
              }}
            >
              Сравнить с другими моделями
            </button>
          </aside>
        </div>

        {/* Описание станка */}
        <section className={styles.machineDescriptionSection}>
          <div className={styles.machineDescription}>
            <h3>Описание станка {machine.model}</h3>
            <p>
              Вертикальный фрезерный обрабатывающий центр {machine.model} — это
              высокопроизводительный станок с ЧПУ, предназначенный для обработки
              металлических заготовок сложной формы. Станок оснащён современной системой
              ЧПУ и обеспечивает высокую точность обработки.
            </p>

            <p>Основные преимущества модели:</p>
            <ul>
              <li>Высокая жёсткость конструкции благодаря литой станине и порталу</li>
              <li>Линейные направляющие HIWIN по всем осям</li>
              <li>Автоматическая система смены инструмента на 24 позиции</li>
              <li>Мощный шпиндель с диапазоном скоростей до 8000 об/мин (опционально до 12000 об/мин)</li>
              <li>Система подачи СОЖ под высоким давлением (опционально)</li>
              <li>Возможность установки поворотного стола для 4-осевой обработки</li>
            </ul>

            <p>
              Станок идеально подходит для серийного производства деталей в машиностроении,
              авиакосмической промышленности, производстве оснастки и пресс-форм.
            </p>
          </div>

          {/* Галерея изображений */}
          <MachineGallery images={galleryImages} alt={machine.model} />
        </section>

        {/* Технические характеристики */}
        <section className={styles.specsSection}>
          <h2 className={styles.sectionTitle}>Технические характеристики</h2>
          <table className={styles.specsTable}>
            <thead>
              <tr>
                <th>Параметр</th>
                <th>Значение</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Рабочий стол</td><td>1600 × 800 мм</td></tr>
              <tr><td>Максимальная нагрузка на стол</td><td>1500 кг</td></tr>
              <tr><td>Перемещение по оси X/Y/Z</td><td>1580 / 800 / 700 мм</td></tr>
              <tr><td>Скорость быстрых перемещений (X/Y/Z)</td><td>24 / 24 / 20 м/мин</td></tr>
              <tr><td>Конус шпинделя</td><td>BT50 (опционально BT40)</td></tr>
              <tr><td>Диапазон скоростей шпинделя</td><td>40–8000 об/мин (опционально до 12000 об/мин)</td></tr>
              <tr><td>Мощность шпинделя</td><td>15 кВт</td></tr>
              <tr><td>Количество инструментов в магазине</td><td>24 (опционально 30)</td></tr>
              <tr><td>Время смены инструмента</td><td>2.5 сек</td></tr>
              <tr><td>Система ЧПУ</td><td>Fanuc 0i-MF</td></tr>
              <tr><td>Точность позиционирования</td><td>±0.005 мм</td></tr>
              <tr><td>Повторяемость позиционирования</td><td>±0.003 мм</td></tr>
              <tr><td>Питание</td><td>380 В, 50 Гц</td></tr>
              <tr><td>Габаритные размеры (Д×Ш×В)</td><td>3500 × 2800 × 2800 мм</td></tr>
              <tr><td>Масса станка</td><td>8500 кг</td></tr>
            </tbody>
          </table>
        </section>

      </div>
    </Layout>
  );
}
