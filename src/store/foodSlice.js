import { createSlice } from '@reduxjs/toolkit'

// LocalStorage key for food items
const FOOD_ITEMS_KEY = 'foodApp_items'

// Save items to localStorage
const saveItemsToStorage = (items) => {
  try {
    localStorage.setItem(FOOD_ITEMS_KEY, JSON.stringify(items))
  } catch (error) {
    console.error('Error saving food items to localStorage:', error)
  }
}

// Sample demo data for first-time users
const sampleFoodItems = [
  {
    id: 'demo-1',
    name: 'Margherita Pizza',
    description: 'Classic pizza with fresh tomatoes, mozzarella, and basil',
    price: 299.99,
    category: 'Pizza',
    image: '🍕'
  },
  {
    id: 'demo-2',
    name: 'Chicken Burger',
    description: 'Grilled chicken breast with lettuce, tomato, and special sauce',
    price: 199.99,
    category: 'Burger',
    image: '🍔'
  },
  {
    id: 'demo-3',
    name: 'Caesar Salad',
    description: 'Fresh romaine lettuce with caesar dressing and croutons',
    price: 149.99,
    category: 'Salad',
    image: '🥗'
  }
]

// Load items from localStorage
const loadItemsFromStorage = () => {
  try {
    const storedItems = localStorage.getItem(FOOD_ITEMS_KEY)
    if (storedItems) {
      const items = JSON.parse(storedItems)
      return items.length > 0 ? items : sampleFoodItems
    }
    // First time - load sample data and save it
    saveItemsToStorage(sampleFoodItems)
    return sampleFoodItems
  } catch (error) {
    console.error('Error loading food items from localStorage:', error)
    return sampleFoodItems
  }
}

const initialState = {
  items: loadItemsFromStorage(),
  loading: false,
  error: null
}

const foodSlice = createSlice({
  name: 'food',
  initialState,
  reducers: {
    // CREATE
    addFoodItem: (state, action) => {
      const newItem = {
        ...action.payload,
        id: Date.now().toString() // Simple ID generation for demo
      }
      state.items.push(newItem)
      // Save to localStorage
      saveItemsToStorage(state.items)
    },
    
    // READ - items are in state.items
    
    // UPDATE
    updateFoodItem: (state, action) => {
      const { id, updates } = action.payload
      const itemIndex = state.items.findIndex(item => item.id === id)
      if (itemIndex !== -1) {
        state.items[itemIndex] = { ...state.items[itemIndex], ...updates }
        // Save to localStorage
        saveItemsToStorage(state.items)
      }
    },
    
    // DELETE
    deleteFoodItem: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload)
      // Save to localStorage
      saveItemsToStorage(state.items)
    },
    
    // Loading states
    setLoading: (state, action) => {
      state.loading = action.payload
    },
    
    setError: (state, action) => {
      state.error = action.payload
      state.loading = false
    },
    
    clearError: (state) => {
      state.error = null
    },
    
    // Reset to sample data (useful for demo)
    resetToSampleData: (state) => {
      state.items = [...sampleFoodItems]
      saveItemsToStorage(state.items)
    }
  }
})

export const {
  addFoodItem,
  updateFoodItem,
  deleteFoodItem,
  setLoading,
  setError,
  clearError,
  resetToSampleData
} = foodSlice.actions

export default foodSlice.reducer