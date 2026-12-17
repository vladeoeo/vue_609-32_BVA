import { apiClient } from './http'

export const itemsApi = {
  // Загружает товары из каталога. Параметры запроса необязательны
  getAll(params = {}) {
    // Отправляем GET-запрос, добавляя параметры к URL
    return apiClient.get('/items', { params })
  }
}