import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import UsersReducer from './redux/UserSlice.jsx'
import { configureStore } from '@reduxjs/toolkit'
import { Provider } from 'react-redux'


export const store = configureStore({
  reducer : {
    users : UsersReducer  
     }
})
//provider permet aux composants d'acceder au store et de se re-render quand il y a une maj du state global
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
    <App />
    </Provider>
  </StrictMode>,
)
