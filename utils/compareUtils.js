const COMPARE_KEY = 'compareList'

export const getCompareList = () => {
  try {
    return JSON.parse(localStorage.getItem(COMPARE_KEY)) || []
  } catch {
    return []
  }
}

export const addToCompare = (machine) => {
  const current = getCompareList()

  // Проверяем, чтобы не добавлять дубликаты
  const exists = current.some((m) => m.id === machine.id)
  if (exists) return false

  const updated = [...current, machine]
  localStorage.setItem(COMPARE_KEY, JSON.stringify(updated))
  return true
}

export const removeFromCompare = (id) => {
  const updated = getCompareList().filter((m) => m.id !== id)
  localStorage.setItem(COMPARE_KEY, JSON.stringify(updated))
}

export const clearCompare = () => {
  localStorage.removeItem(COMPARE_KEY)
}
