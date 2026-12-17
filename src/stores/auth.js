import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { authApi } from '@/api/auth'
import { useCartStore } from './cart'
import { useFavoritesStore } from './favorites'
import router from '@/router'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(null)
  const user = ref(null)
  const activeModal = ref(null)

  const isAuthenticated = computed(() => Boolean(token.value))

  // Переносим гостевые данные из localStorage в БД после входа
  const syncUserData = async () => {
    const cartStore = useCartStore()
    const favoritesStore = useFavoritesStore()
    //Промис (Promise) — это объект JavaScript, который хранит состояние операции, результат которой станет известен позже. Например, запрос к серверу уже отправлен, а ответ ещё в пути.
    await Promise.all([
      cartStore.syncWithServer(),
      favoritesStore.syncWithServer()
    ])
  }

  // Регистрация
  const register = async (fullName, email, password) => {
    const res = await authApi.register(fullName, email, password)
    token.value = res.token
    user.value = res.data
    await syncUserData()
  }

  // Авторизация
  const login = async (email, password) => {
    const res = await authApi.login(email, password)
    token.value = res.token
    user.value = res.data
    await syncUserData()
  }

  // Проверка токена при перезагрузке сайта
  const checkAuth = async () => {
    if (!token.value) return
    try {
      user.value = await authApi.getMe()
      await syncUserData()
    } catch {
      logout()
    }
  }

  // Выход из аккаунта
  const logout = () => {
    token.value = null
    user.value = null
    useCartStore().clearCart()
    useFavoritesStore().clearFavorites()
    router.push({ name: 'catalog' })
  }

  return { token, user, isAuthenticated, register, login, checkAuth, logout, activeModal }
}, {
  persist: {
    paths: ['token', 'user']
  }
})