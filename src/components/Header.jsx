import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { User, LogOut, Plus } from 'lucide-react'
import { logout } from '../store/authSlice'
import { logoutUser } from '../utils/auth'
import AuthModal from './AuthModal'
import FoodModal from './FoodModal'

const Header = () => {
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [showFoodModal, setShowFoodModal] = useState(false)
  const [authMode, setAuthMode] = useState('login')

  const dispatch = useDispatch()
  const { user, isAuthenticated } = useSelector(state => state.auth)

  const handleLogin = () => {
    setAuthMode('login')
    setShowAuthModal(true)
  }

  const handleSignup = () => {
    setAuthMode('signup')
    setShowAuthModal(true)
  }

  const handleLogout = () => {
    logoutUser()
    dispatch(logout())
  }

  const handleAddFood = () => {
    setShowFoodModal(true)
  }

  return (
    <>
      <header className="backdrop-blur-md bg-white/5 border-b border-white/10 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center py-4">
            <a href="/" className="flex items-center gap-3 text-3xl font-display font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent hover:scale-105 transition-all duration-300 tracking-tight">
              🍽️ FoodApp
            </a>

            <nav className="flex items-center gap-4">
              {isAuthenticated ? (
                <>
                  <button 
                    onClick={handleAddFood}
                    data-add-food
                    className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-medium px-4 py-2 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center gap-2"
                  >
                    <Plus size={16} />
                    Add Food
                  </button>
                  
                  <div className="flex items-center gap-2 text-sm text-white/80 px-3 py-2 bg-white/10 rounded-lg">
                    <User size={16} />
                    <span>Welcome, {user?.name}</span>
                  </div>
                  
                  <button
                    onClick={handleLogout}
                    className="bg-white/10 hover:bg-white/20 text-white font-medium px-4 py-2 rounded-lg transition-all duration-200 border border-white/20 hover:border-white/30 flex items-center gap-2"
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                </>
              ) : (
                <div className="flex gap-3">
                  <button
                    onClick={handleLogin}
                    className="bg-white/10 hover:bg-white/20 text-white font-medium px-4 py-2 rounded-lg transition-all duration-200 border border-white/20 hover:border-white/30"
                  >
                    Login
                  </button>
                  <button
                    onClick={handleSignup}
                    className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-medium px-4 py-2 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                  >
                    Sign Up
                  </button>
                </div>
              )}
            </nav>
          </div>
        </div>
      </header>

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        initialMode={authMode}
      />

      {isAuthenticated && (
        <FoodModal
          isOpen={showFoodModal}
          onClose={() => setShowFoodModal(false)}
        />
      )}
    </>
  )
}

export default Header