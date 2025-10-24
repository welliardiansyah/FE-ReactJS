import { legacy_createStore as createStore } from 'redux'

const initialState = {
  sidebarShow: true,
  theme: 'light',

  token: localStorage.getItem('token') || null,
  isAuthenticated: !!localStorage.getItem('token'),
}

const changeState = (state = initialState, { type, ...rest }) => {
  switch (type) {
    case 'set':
      return { ...state, ...rest }

    case 'login':
      localStorage.setItem('token', rest.token)
      return {
        ...state,
        token: rest.token,
        isAuthenticated: true,
      }

    case 'logout':
      localStorage.removeItem('token')
      return {
        ...state,
        token: null,
        isAuthenticated: false,
      }

    default:
      return state
  }
}

const store = createStore(changeState)
export default store
