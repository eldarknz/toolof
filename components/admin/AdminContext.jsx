import { createContext, useContext, useEffect, useState } from 'react'

const AdminContext = createContext()

export function AdminProvider({ children }) {
  const [isAdmin, setIsAdmin] = useState(false)
  const [machines, setMachines] = useState([])

  // ---------- INIT ----------
  useEffect(() => {
    const savedAdmin = localStorage.getItem('adminMode')
    if (savedAdmin === 'true') setIsAdmin(true)

    const savedMachines = localStorage.getItem('machinesData')
    if (savedMachines) {
      try {
        setMachines(JSON.parse(savedMachines))
      } catch {
        console.warn('Ошибка загрузки сохранённых станков')
      }
    }
  }, [])

  // ---------- SAVE ----------
  useEffect(() => {
    localStorage.setItem('adminMode', isAdmin)
  }, [isAdmin])

  useEffect(() => {
    localStorage.setItem('machinesData', JSON.stringify(machines))
  }, [machines])

  // ---------- ACTIONS ----------
  const toggleAdmin = () => setIsAdmin((prev) => !prev)

  const addMachine = (machine) => {
    setMachines((prev) => [...prev, machine])
  }

  const getMachineData = (filePath) => {
    const fileName = filePath.split('\\').pop().split('/').pop()
    const machineName = fileName.replace('.HTML', '').replace('.html', '')

    const templates = {
      'VMC1580L': {
        name: 'WMT CNC VMC1580L',
        image: '/images/wmt-cnc-vmc1580l.png',
        price: 'от 355 000 CNY',
        specs: [
          'Тип: Вертикальный обрабатывающий центр',
          'Рабочий стол: 800 × 1600 мм',
          'Ход по осям: 1500/800/700 мм',
          'Шпиндель: BT50/BT40',
          'Скорость шпинделя: 6000 об/мин',
        ],
      },
      'GCG-1320KB': {
        name: 'Арматек GCG-1320KB',
        image: '/images/armatek-gcg-1320kb.png',
        price: 'от 2 850 000 руб.',
        specs: [
          'Тип: Круглошлифовальный с ЧПУ',
          'Высота центров: 135 мм',
          'Макс. диаметр: 200 мм',
          'ЧПУ: Fanuc 0i-TF',
          'Скорость шпинделя: до 3000 об/мин',
        ],
      },
      'ARV-1300': {
        name: 'Jaewoo ARV-1300',
        image: '/images/jaewoo-arv-1300.png',
        price: 'от 54 452 USD',
        specs: [
          'Тип: Вертикальный обрабатывающий центр',
          'Ход по осям: 1300/800/600 мм',
          'Скорость шпинделя: 8000 об/мин',
          'ЧПУ: Fanuc 0i-MF',
          'Инструменты: 24 позиции',
        ],
      },
    }

    for (const [key, tpl] of Object.entries(templates)) {
      if (machineName.includes(key)) return tpl
    }

    return {
      name: machineName,
      image: '/images/placeholder.png',
      price: 'Цена по запросу',
      specs: [
        'Тип: Новый станок',
        'Статус: Требуется настройка данных',
      ],
    }
  }

  return (
    <AdminContext.Provider
      value={{
        isAdmin,
        setIsAdmin, // ✅ добавлено сюда
        toggleAdmin,
        machines,
        addMachine,
        getMachineData,
      }}
    >
      {children}
    </AdminContext.Provider>
  )
}

export function useAdmin() {
  const context = useContext(AdminContext)
  if (!context) {
    throw new Error('useAdmin must be used within AdminProvider')
  }
  return context
}
