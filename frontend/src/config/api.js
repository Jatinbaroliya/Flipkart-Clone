// API Configuration
// Uses environment variables for different deployment environments

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

export const API_ENDPOINTS = {
  BASE_URL: API_BASE_URL,
  FETCH_PRODUCTS: `${API_BASE_URL}/fetchProducts`,
  PRODUCT_DETAILS: `${API_BASE_URL}/productDetails`,
  SIGNUP: `${API_BASE_URL}/signup`,
  LOGIN: `${API_BASE_URL}/login`,
  GET_KEY: `${API_BASE_URL}/getKey`,
  BUY_PRODUCT: `${API_BASE_URL}/buyProduct`,
  CREATE_CART_ORDER: `${API_BASE_URL}/createCartOrder`,
  PLACE_ORDER: `${API_BASE_URL}/placeOrder`,
  ORDER_HISTORY: `${API_BASE_URL}/orderHistory`,
  PAYMENT_VERIFICATION: `${API_BASE_URL}/paymentVerification`,
};

export default API_ENDPOINTS;
