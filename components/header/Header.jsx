import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { useAdmin } from '@/components/admin/AdminContext'
import styles from './Header.module.scss'

export default function Header() {
  const router = useRouter()
  const { isAdmin, setIsAdmin } = useAdmin()

  const [showLoginModal, setShowLoginModal] = useState(false)
  const [login, setLogin] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [currentUser, setCurrentUser] = useState(null)

  useEffect(() => {
    // Восстановление пользователя при загрузке
    const storedLogin = localStorage.getItem('login')
    const storedRole = localStorage.getItem('userRole')

    if (storedLogin) setCurrentUser(storedLogin)
    if (storedRole === 'admin') setIsAdmin(true)
  }, [setIsAdmin])

  const handleLogin = (e) => {
    e.preventDefault()

    if (login === 'admin' && password === '12345') {
      localStorage.setItem('userRole', 'admin')
      localStorage.setItem('login', login)
      setIsAdmin(true)
      setCurrentUser(login)
      setShowLoginModal(false)
      router.push('/account')
    } else if (login && password) {
      localStorage.setItem('userRole', 'user')
      localStorage.setItem('login', login)
      setIsAdmin(false)
      setCurrentUser(login)
      setShowLoginModal(false)
      router.push('/account')
    } else {
      setError('Введите логин и пароль')
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('userRole')
    localStorage.removeItem('login')
    setIsAdmin(false)
    setCurrentUser(null)
    router.push('/')
  }

  return (
    <>
      <header className={styles.header}>
        <div className={styles.header__container}>
          <a href="/" className={styles.logo}>
            <span>TOOLOF.RU</span>
          </a>

          <nav className={styles.nav}>
            <a href="#" className={styles.nav__link}>Каталог</a>
            <a href="#" className={styles.nav__link}>Производители</a>
            <a href="#" className={styles.nav__link}>Услуги</a>
            <a href="#" className={styles.nav__link}>О компании</a>
            <a href="#" className={styles.nav__link}>Контакты</a>
          </nav>

          <div className={styles.userActions}>
            {currentUser ? (
              <>
                <span
                  className={`${styles.userName} ${isAdmin ? styles.adminUser : ''}`}
                  onClick={() => router.push('/account')}
                  title="Личный кабинет"
                >
                  {currentUser}
                </span>
              </>
            ) : (
              <button
                className={`${styles.btn} ${styles.btnOutline}`}
                onClick={() => setShowLoginModal(true)}
              >
                Войти
              </button>
            )}

            <button className={`${styles.btn} ${styles.btnOutline}`}>Избранное</button>

            <button className={`${styles.btn} ${styles.btnPrimary}`}>
              Разместить объявление
            </button>

            {currentUser && (
              <button className={`${styles.btn} ${styles.btnOutline}`} onClick={handleLogout}>
                Выйти
              </button>
            )}
          </div>
        </div>
      </header>

      {showLoginModal && (
        <div className={styles.modalOverlay} onClick={() => setShowLoginModal(false)}>
          <div
            className={styles.modal}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className={styles.modalTitle}>Вход в личный кабинет</h2>
            <form onSubmit={handleLogin} className={styles.loginForm}>
              <label>
                Логин:
                <input
                  type="text"
                  value={login}
                  onChange={(e) => setLogin(e.target.value)}
                  placeholder="Введите логин"
                  required
                />
              </label>

              <label>
                Пароль:
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Введите пароль"
                  required
                />
              </label>

              {error && <div className={styles.error}>{error}</div>}

              <button type="submit" className={styles.btnPrimary}>
                Войти
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
