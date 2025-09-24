// Utility functions for authentication
// Since we're not using a real database, we'll simulate authentication with localStorage

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export const validatePhone = (phone) => {
  const phoneRegex = /^[\d\s\-+()]+$/
  return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10
}

export const validatePassword = (password) => {
  return password.length >= 6
}

export const validateName = (name) => {
  return name.trim().length >= 2
}

export const validateAddress = (address) => {
  return address.trim().length >= 5
}

// Simulate user storage
const USERS_KEY = 'food_app_users'
const CURRENT_USER_KEY = 'food_app_current_user'

export const getStoredUsers = () => {
  try {
    const users = localStorage.getItem(USERS_KEY)
    return users ? JSON.parse(users) : []
  } catch (error) {
    console.error('Error reading users from localStorage:', error)
    return []
  }
}

export const storeUser = (user) => {
  try {
    const users = getStoredUsers()
    users.push(user)
    localStorage.setItem(USERS_KEY, JSON.stringify(users))
    return true
  } catch (error) {
    console.error('Error storing user:', error)
    return false
  }
}

export const findUserByEmail = (email) => {
  const users = getStoredUsers()
  return users.find(user => user.email.toLowerCase() === email.toLowerCase())
}

export const authenticateUser = (email, password) => {
  const user = findUserByEmail(email)
  if (user && user.password === password) {
    // Don't return the password
    const { password: _, ...userWithoutPassword } = user
    return userWithoutPassword
  }
  return null
}

export const createUser = (userData) => {
  const existingUser = findUserByEmail(userData.email)
  if (existingUser) {
    throw new Error('User with this email already exists')
  }

  const newUser = {
    id: Date.now().toString(),
    ...userData,
    createdAt: new Date().toISOString()
  }

  if (storeUser(newUser)) {
    // Return user without password
    const { password: _, ...userWithoutPassword } = newUser
    return userWithoutPassword
  } else {
    throw new Error('Failed to create user')
  }
}

export const getCurrentUser = () => {
  try {
    const user = localStorage.getItem(CURRENT_USER_KEY)
    return user ? JSON.parse(user) : null
  } catch (error) {
    console.error('Error reading current user:', error)
    return null
  }
}

export const setCurrentUser = (user) => {
  try {
    if (user) {
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user))
    } else {
      localStorage.removeItem(CURRENT_USER_KEY)
    }
    return true
  } catch (error) {
    console.error('Error setting current user:', error)
    return false
  }
}

export const logoutUser = () => {
  setCurrentUser(null)
}