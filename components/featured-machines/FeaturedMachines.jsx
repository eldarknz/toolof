import { useAdmin } from '@/components/admin/AdminContext';
import AddMachineModal from '@/components/add-machine-modal/AddMachineModal';
import { useState } from 'react';
import styles from './FeaturedMachines.module.scss';

const DEFAULT_MACHINES = [
  {
    id: 'armatek-gcg-1320kb',
    name: 'Арматек GCG-1320KB',
    image: '/images/armatek-gcg-1320kb.png',
    specs: [
      'Тип: Круглошлифовальный с ЧПУ',
      'Высота центров: 135 мм',
      'Макс. диаметр: 200 мм',
      'ЧПУ: Fanuc 0i-TF',
      'Скорость шпинделя: до 3000 об/мин',
    ],
    price: 'от 2 850 000 руб.',
  },
  {
    id: 'wmt-cnc-vmc1580l',
    name: 'WMT CNC VMC1580L',
    image: '/images/wmt-cnc-vmc1580l.png',
    specs: [
      'Тип: Вертикальный обрабатывающий центр',
      'Рабочий стол: 800 × 1600 мм',
      'Ход по осям: 1500/800/700 мм',
      'Шпиндель: BT50/BT40',
      'Скорость шпинделя: 6000 об/мин',
    ],
    price: 'от 355 000 CNY',
  },
  {
    id: 'jaewoo-arv-1300',
    name: 'Jaewoo ARV-1300',
    image: '/images/jaewoo-arv-1300.png',
    specs: [
      'Тип: Вертикальный обрабатывающий центр',
      'Ход по осям: 1300/800/600 мм',
      'Скорость шпинделя: 8000 об/мин',
      'ЧПУ: Fanuc 0i-MF',
      'Инструменты: 24 позиции',
    ],
    price: 'от 54 452 USD',
  },
  {
    id: 'jaewoo-arv-1300-12000rpm',
    name: 'Jaewoo ARV-1300 (12000 RPM)',
    image: '/images/jaewoo-arv-1300.png',
    specs: [
      'Тип: Вертикальный обрабатывающий центр',
      'Ход по осям: 1300/800/600 мм',
      'Скорость шпинделя: 12000 об/мин',
      'ЧПУ: Fanuc 0i-MF',
      'Особенность: С маслоохладителем',
    ],
    price: 'от 58 752 USD',
  },
];

export default function FeaturedMachines() {
  const { isAdmin, machines, addMachine, getMachineData } = useAdmin();
  const [isModalOpen, setModalOpen] = useState(false);

  const handleAddMachine = (filePath) => {
    const data = getMachineData(filePath);
    addMachine(data);
    setModalOpen(false);
  };

  // сначала дефолтные, потом добавленные админом
  const allMachines = [...DEFAULT_MACHINES, ...machines];

  return (
    <section className={styles.featured}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Популярные станки</h2>

        {isAdmin && (
          <button
            className={`${styles.btn} ${styles.btnPrimary}`}
            onClick={() => setModalOpen(true)}
            style={{ marginBottom: '20px' }}
          >
            + Добавить станок
          </button>
        )}

        <div id="machinesGrid" className={styles.grid}>
          {allMachines.map((m, i) => (
            <div key={i} className={styles.card}>
              <img src={m.image} alt={m.name} className={styles.card__image} />
              <div className={styles.card__content}>
                <h3 className={styles.card__title}>{m.name}</h3>
                <ul className={styles.card__specs}>
                  {m.specs.map((s, idx) => (
                    <li key={idx} dangerouslySetInnerHTML={{ __html: s }} />
                  ))}
                </ul>
                <div className={styles.card__price}>{m.price}</div>
              </div>
            </div>
          ))}
        </div>

        <AddMachineModal
          isOpen={isModalOpen}
          onClose={() => setModalOpen(false)}
          onConfirm={handleAddMachine}
        />
      </div>
    </section>
  );
}
