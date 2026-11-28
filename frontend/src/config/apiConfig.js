// Django Backend API Configuration
export const API_BASE_URL = 'http://localhost:8000'

export const API_ENDPOINTS = {
  login: `${API_BASE_URL}/api/login`,
  offers: `${API_BASE_URL}/api/restaurants-list/offers`,
  restaurantsList: `${API_BASE_URL}/api/restaurants-list`,
  restaurantDetails: (id) => `${API_BASE_URL}/api/restaurants-list/${id}`,
  orders: `${API_BASE_URL}/api/orders`,
}
