// equipmentTree — дерево категорий
export const equipmentTree = {
  cnc: {
    name: 'Станки с ЧПУ',
    groups: {
      turning: 'Токарные станки',
      milling: 'Фрезерные станки',
      '5axis': '5-осевые обрабатывающие центры',
      laser: 'Лазерная резка',
      edm: 'Электроэрозионные станки',
      grinding: 'Шлифовальные станки',
      pressing: 'Листогибочные прессы',
      cutting: 'Отрезные станки',
      gear: 'Зубообрабатывающие станки',
      heavy: 'Тяжелая металлообработка',
      boring: 'Расточные станки',
      multifunctional: 'Многофункциональные станки',
    },
  },
  manual: {
    name: 'Станки с ручным управлением',
    groups: {
      turning: 'Токарные станки',
      milling: 'Фрезерные станки',
      drilling: 'Сверлильные станки',
      grinding: 'Шлифовальные станки',
      sawing: 'Отрезные станки',
    },
  },
  plc: {
    name: 'Станки с PLC',
    groups: {
      pressing: 'Прессы',
      bending: 'Гибочное оборудование',
      automation: 'Автоматические линии',
    },
  },
  auxiliary: {
    name: 'Вспомогательное оборудование',
    groups: {
      loading: 'Загрузчики',
      measuring: 'Измерительное оборудование',
      tooling: 'Оборудование для заточки инструмента',
      cooling: 'Системы охлаждения',
      compressor: 'Компрессорное оборудование',
    },
  },
  robots: {
    name: 'Промышленные роботы',
    groups: {
      welding: 'Сварочные роботы',
      handling: 'Роботы-манипуляторы',
      assembly: 'Сборочные роботы',
      painting: 'Окрасочные роботы',
    },
  },
};

// machineTypes
export const machineTypes = {
  turning: {
    'slant-bed': 'С наклонной станиной',
    'horizontal-bed': 'С горизонтальной станиной',
    vertical: 'Вертикально-токарные',
    automatic: 'Токарные автоматы',
    carousel: 'Карусельные',
    tube: 'Трубонарезные',
    'multi-turn': 'Многофункциональные',
  },
  milling: {
    '3axis': '3-осевые обрабатывающие центры',
    '5axis': '5-осевые обрабатывающие центры',
    horizontal: 'Горизонтально-фрезерные',
    vertical: 'Вертикально-фрезерные',
    portal: 'Портальные фрезерные центры',
    universal: 'Универсальные фрезерные',
  },
  grinding: {
    surface: 'Плоскошлифовальные',
    centerless: 'Бесцентровые шлифовальные',
    cylindrical: 'Круглошлифовальные',
    internal: 'Внутришлифовальные',
    profile: 'Профилешлифовальные',
  },
  default: {
    standard: 'Стандартное исполнение',
    heavy: 'Усиленное исполнение',
    precision: 'Прецизионное исполнение',
    compact: 'Компактное исполнение',
  },
};

// accuracyOptions
export const accuracyOptions = {
  'very-high': 'Очень высокая (до 0.001 мм)',
  high: 'Высокая (0.001–0.005 мм)',
  medium: 'Средняя (0.005–0.02 мм)',
  low: 'Низкая (более 0.02 мм)',
};

// генератор 100 машин
export function generateMachines() {
  const machines = [];
  const controlTypes = Object.keys(equipmentTree);
  const mainGroups = [
    'turning', 'milling', '5axis', 'laser', 'edm', 'grinding', 'pressing',
    'cutting', 'gear', 'heavy',
  ];
  const accuracyLevels = Object.keys(accuracyOptions);

  const models = ['ARV', 'ART', 'HMC', 'VMC', 'LaserCut', 'EDM-Pro', 'GrindMaster', 'PressForce'];
  const sizes = ['400', '500', '600', '700', '800', '1000', '1200', '1500', '2000'];
  const suffixes = ['', 'Plus', 'Pro', 'Max', 'Ultra', 'Elite'];

  for (let i = 1; i <= 100; i++) {
    const controlType = controlTypes[Math.floor(Math.random() * controlTypes.length)];
    const mainGroup = mainGroups[Math.floor(Math.random() * mainGroups.length)];
    const accuracy = accuracyLevels[Math.floor(Math.random() * accuracyLevels.length)];
    const availableTypes = machineTypes[mainGroup]
      ? Object.keys(machineTypes[mainGroup])
      : Object.keys(machineTypes.default);
    const machineType = availableTypes[Math.floor(Math.random() * availableTypes.length)];

    const model = models[Math.floor(Math.random() * models.length)];
    const size = sizes[Math.floor(Math.random() * sizes.length)];
    const suffix = suffixes[Math.floor(Math.random() * suffixes.length)];
    const modelName = `${model}-${size}${suffix ? '-' + suffix : ''}`;

    machines.push({
      id: `machine-${i}`,
      model: modelName,
      controlType,
      mainGroup,
      machineType,
      accuracy,
      image: 'https://via.placeholder.com/300x200/0054b3/ffffff?text=TOOLOF',
      price: `${Math.floor(Math.random() * 200 + 30)} 000 USD`,
      type:
        equipmentTree[controlType]?.groups[mainGroup] ||
        'Металлообрабатывающий станок',
      specs: {
        'Рабочая зона': `${size}×${Math.floor(size * 0.8)}×${Math.floor(size * 0.6)} мм`,
        Шпиндель: `${Math.floor(Math.random() * 10000 + 3000)} об/мин`,
        Мощность: `${Math.floor(Math.random() * 30 + 5)} кВт`,
        Точность:
          accuracy === 'very-high'
            ? '0.001 мм'
            : accuracy === 'high'
            ? '0.005 мм'
            : accuracy === 'medium'
            ? '0.01 мм'
            : '0.02 мм',
        Вес: `${Math.floor(Math.random() * 15000 + 2000)} кг`,
      },
      description: `Высокопроизводительный станок серии ${model} для профессионального использования.`,
    });
  }
  return machines;
}
