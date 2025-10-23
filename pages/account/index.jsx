import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import Layout from '@/components/layout/Layout'
import styles from './Account.module.scss'
import CartMachineCard from '@/components/cart-machine-card/CartMachineCard'

export default function AccountPage() {
  const router = useRouter()
  const [currentUser, setCurrentUser] = useState(null)
  const [role, setRole] = useState(null)
  const [activeTab, setActiveTab] = useState('requests')
  const [cart, setCart] = useState([])

  useEffect(() => {
    const storedLogin = localStorage.getItem('login')
    const storedRole = localStorage.getItem('userRole')
    if (!storedLogin) {
      router.push('/')
      return
    }
    setCurrentUser(storedLogin)
    setRole(storedRole)
    const savedCart = JSON.parse(localStorage.getItem('cart') || '[]')
    setCart(savedCart)
  }, [router])

  const removeFromCart = (id) => {
    const updated = cart.filter((item) => item.id !== id)
    setCart(updated)
    localStorage.setItem('cart', JSON.stringify(updated))
  }

  const clearCart = () => {
    setCart([])
    localStorage.removeItem('cart')
  }

  if (!currentUser) {
    return (
      <Layout>
        <div className={styles.loading}>Загрузка личного кабинета...</div>
      </Layout>
    )
  }

  const total = cart.reduce((sum, item) => sum + (item.totalCNY || 0), 0)

  return (
    <Layout>
      <div className={styles.container}>
        {/* Sidebar */}
        <aside className={styles.sidebar}>
          <h2 className={styles.sidebarTitle}>Личный кабинет</h2>
          <ul className={styles.sidebarMenu}>
            <li><a onClick={() => setActiveTab('requests')} className={activeTab === 'requests' ? styles.active : ''}>Мои заявки</a></li>
            <li><a onClick={() => setActiveTab('cart')} className={activeTab === 'cart' ? styles.active : ''}>Корзина</a></li>
            <li><a onClick={() => setActiveTab('favorites')} className={activeTab === 'favorites' ? styles.active : ''}>Избранное</a></li>
            <li><a onClick={() => setActiveTab('profile')} className={activeTab === 'profile' ? styles.active : ''}>Профиль</a></li>
            <li><a onClick={() => setActiveTab('settings')} className={activeTab === 'settings' ? styles.active : ''}>Настройки</a></li>
            <li><a onClick={() => {
              localStorage.clear()
              router.push('/')
            }}>Выйти</a></li>
          </ul>
        </aside>

        {/* Content */}
        <main className={styles.content}>
          {activeTab === 'requests' && (
            <>
              <h1 className={styles.pageTitle}>Мои заявки</h1>
              <p>Здесь будут отображаться ваши заявки на станки и КП.</p>
            </>
          )}

          {activeTab === 'cart' && (
            <>
              <h1 className={styles.pageTitle}>Моя корзина</h1>

              {cart.length === 0 ? (
                <div className={styles.emptyCart}>
                  <div className={styles.emptyCartIcon}>🛒</div>
                  <p className={styles.emptyCartText}>Ваша корзина пуста</p>
                </div>
              ) : (
                <div className={styles.cartGrid}>
                  {cart.map((item) => (
                    <CartMachineCard
                      key={item.id}
                      item={item}
                      onRemove={(id) => removeFromCart(id)}
                      onCheckout={(it) => alert(`Оформление заказа для ${it.model}`)}
                    />
                  ))}
                </div>
              )}
            </>
          )}

          {activeTab === 'favorites' && (
            <>
              <h1 className={styles.pageTitle}>Избранное</h1>
              <p>Здесь будут отображаться станки, добавленные в Избранное.</p>
            </>
          )}

          {activeTab === 'profile' && (
            <>
              <h1 className={styles.pageTitle}>Профиль</h1>
              <p>Здесь будут отображаться данные профиля.</p>
            </>
          )}

          {activeTab === 'settings' && (
            <>
              <h1 className={styles.pageTitle}>Настройки</h1>
              <p>Здесь будут отображаться настройки профиля.</p>
            </>
          )}
        </main>
      </div>
    </Layout>
  )
}
