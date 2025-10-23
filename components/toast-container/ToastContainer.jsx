import { useState, useCallback } from 'react'
import Toast from '../toast/Toast'

// Глобальная ссылка, чтобы можно было вызывать showToast() из любого места
let addToastExternal

export function useToast() {
  const [toasts, setToasts] = useState([])

  const addToast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random()
    setToasts((prev) => [...prev, { id, message, type }])

    // автоудаление через 2.5 секунды
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 2500)
  }, [])

  addToastExternal = addToast

  return { toasts, addToast }
}

export function ToastContainer() {
  const { toasts } = useToast()

  return (
    <div
      style={{
        position: 'fixed',
        top: 20,
        right: 20,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: '12px',
        zIndex: 9999,
        pointerEvents: 'none',
      }}
    >
      {toasts.map((t, index) => (
        <div
          key={t.id}
          style={{
            transition: 'all 0.3s ease',
            transform: `translateY(${index * 10}px)`,
          }}
        >
          <Toast message={t.message} type={t.type} />
        </div>
      ))}
    </div>
  )
}

// Глобальная функция для вызова уведомлений
export function showToast(message, type = 'success') {
  addToastExternal?.(message, type)
}
