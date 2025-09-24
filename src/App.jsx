import { useEffect } from 'react'
import { Provider } from 'react-redux'
import { useDispatch } from 'react-redux'
import { store } from './store'
import { loginSuccess } from './store/authSlice'
import { getCurrentUser } from './utils/auth'
import Header from './components/Header'
import FoodGrid from './components/FoodGrid'


const AppContent = () => {
  const dispatch = useDispatch()

  useEffect(() => {
    // Check if user is already logged in on app start
    const currentUser = getCurrentUser()
    if (currentUser) {
      dispatch(loginSuccess(currentUser))
    }
  }, [dispatch])

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-8">
        <FoodGrid />
      </main>
    </div>
  )
}

function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  )
}

export default App
