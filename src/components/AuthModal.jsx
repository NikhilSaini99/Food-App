import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { X } from 'lucide-react'
import { 
  loginStart, 
  loginSuccess, 
  loginFailure, 
  signupStart, 
  signupSuccess, 
  signupFailure,
  clearError 
} from '../store/authSlice'
import { 
  authenticateUser, 
  createUser, 
  setCurrentUser,
  validateEmail,
  validatePassword,
  validateName,
  validateAddress,
  validatePhone
} from '../utils/auth'

const AuthModal = ({ isOpen, onClose, initialMode = 'login' }) => {
  const [mode, setMode] = useState(initialMode) // 'login' or 'signup'
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    address: '',
    phone: ''
  })
  const [formErrors, setFormErrors] = useState({})

  const dispatch = useDispatch()
  const { loading, error } = useSelector(state => state.auth)

  // Reset mode when initialMode changes
  useEffect(() => {
    setMode(initialMode)
  }, [initialMode])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    
    // Clear field error when user starts typing
    if (formErrors[name]) {
      setFormErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validateForm = () => {
    const errors = {}

    if (mode === 'signup') {
      if (!validateName(formData.name)) {
        errors.name = 'Name must be at least 2 characters long'
      }
      
      if (!validateAddress(formData.address)) {
        errors.address = 'Address must be at least 5 characters long'
      }
      
      if (!validatePhone(formData.phone)) {
        errors.phone = 'Please enter a valid phone number'
      }
    }

    if (!validateEmail(formData.email)) {
      errors.email = 'Please enter a valid email address'
    }

    if (!validatePassword(formData.password)) {
      errors.password = 'Password must be at least 6 characters long'
    }

    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    dispatch(clearError())

    if (mode === 'login') {
      dispatch(loginStart())
      try {
        const user = authenticateUser(formData.email, formData.password)
        if (user) {
          setCurrentUser(user)
          dispatch(loginSuccess(user))
          onClose()
          setFormData({
            name: '',
            email: '',
            password: '',
            address: '',
            phone: ''
          })
        } else {
          dispatch(loginFailure('Invalid email or password'))
        }
      } catch {
        dispatch(loginFailure('Login failed. Please try again.'))
      }
    } else {
      dispatch(signupStart())
      try {
        const user = createUser({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          address: formData.address,
          phone: formData.phone
        })
        setCurrentUser(user)
        dispatch(signupSuccess(user))
        onClose()
        setFormData({
          name: '',
          email: '',
          password: '',
          address: '',
          phone: ''
        })
      } catch (err) {
        dispatch(signupFailure(err.message))
      }
    }
  }

  const switchMode = () => {
    setMode(mode === 'login' ? 'signup' : 'login')
    setFormErrors({})
    dispatch(clearError())
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in" onClick={onClose}>
      <div className="backdrop-blur-sm bg-white/5 border border-white/10 rounded-xl shadow-2xl p-8 w-full max-w-md mx-auto animate-scale-in" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-white to-blue-300 bg-clip-text text-transparent">
            {mode === 'login' ? 'Welcome Back' : 'Join FoodApp'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition-all duration-200"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {mode === 'signup' && (
            <div className="space-y-2">
              <label htmlFor="name" className="block text-sm font-medium text-white/90">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                placeholder="Enter your full name"
                required
              />
              {formErrors.name && (
                <div className="text-red-400 text-sm mt-1">{formErrors.name}</div>
              )}
            </div>
          )}

          <div className="space-y-2">
            <label htmlFor="email" className="block text-sm font-medium text-white/90">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              placeholder="Enter your email"
              required
            />
            {formErrors.email && (
              <div className="text-red-400 text-sm mt-1">{formErrors.email}</div>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="block text-sm font-medium text-white/90">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              placeholder="Enter your password"
              required
            />
            {formErrors.password && (
              <div className="text-red-400 text-sm mt-1">{formErrors.password}</div>
            )}
          </div>

          {mode === 'signup' && (
            <>
              <div className="space-y-2">
                <label htmlFor="address" className="block text-sm font-medium text-white/90">
                  Address
                </label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  placeholder="Enter your address"
                  required
                />
                {formErrors.address && (
                  <div className="text-red-400 text-sm mt-1">{formErrors.address}</div>
                )}
              </div>

              <div className="space-y-2">
                <label htmlFor="phone" className="block text-sm font-medium text-white/90">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  placeholder="Enter your phone number"
                  required
                />
                {formErrors.phone && (
                  <div className="text-red-400 text-sm mt-1">{formErrors.phone}</div>
                )}
              </div>
            </>
          )}

          {error && (
            <div className="text-red-400 text-sm text-center bg-red-500/10 border border-red-500/20 rounded-lg p-3">{error}</div>
          )}

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-medium px-4 py-3 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            disabled={loading}
          >
            {loading ? (
              <div className="flex items-center justify-center gap-2">
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                <span>Processing...</span>
              </div>
            ) : (
              mode === 'login' ? 'Sign In' : 'Create Account'
            )}
          </button>
        </form>

        <div className="text-center mt-8">
          <p className="text-sm text-white/60">
            {mode === 'login' ? "Don't have an account? " : "Already have an account? "}
            <button
              onClick={switchMode}
              className="text-blue-400 hover:text-blue-300 font-medium transition-colors duration-200"
            >
              {mode === 'login' ? 'Sign up' : 'Sign in'}
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}

export default AuthModal