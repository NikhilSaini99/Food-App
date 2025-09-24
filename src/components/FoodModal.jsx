import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { X } from 'lucide-react'
import { addFoodItem, updateFoodItem } from '../store/foodSlice'
import { getFoodImageUrl } from '../utils/foodImages'
import CustomSelect from './CustomSelect'

const FoodModal = ({ isOpen, onClose, editingItem = null }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    image: '🍽️'
  })
  const [formErrors, setFormErrors] = useState({})

  const dispatch = useDispatch()
  const { loading } = useSelector(state => state.food)

  const foodEmojis = ['🍕', '🍔', '🍟', '🌭', '🥗', '🍝', '🍜', '🍲', '🥘', '🍛', '🍣', '🍤', '🥟', '🍰', '🧁', '🍪', '🍩', '🍦', '🥤', '☕']
  
  const foodCategories = [
    { value: 'Pizza', label: 'Pizza' },
    { value: 'Burger', label: 'Burger' },
    { value: 'Salad', label: 'Salad' },
    { value: 'Pasta', label: 'Pasta' },
    { value: 'Asian', label: 'Asian' },
    { value: 'Mexican', label: 'Mexican' },
    { value: 'Italian', label: 'Italian' },
    { value: 'Indian', label: 'Indian' },
    { value: 'Seafood', label: 'Seafood' },
    { value: 'Sandwich', label: 'Sandwich' },
    { value: 'Soup', label: 'Soup' },
    { value: 'Appetizer', label: 'Appetizer' },
    { value: 'Main Course', label: 'Main Course' },
    { value: 'Side Dish', label: 'Side Dish' },
    { value: 'Dessert', label: 'Dessert' },
    { value: 'Bakery', label: 'Bakery' },
    { value: 'Beverage', label: 'Beverage' },
    { value: 'Coffee', label: 'Coffee' },
    { value: 'Smoothie', label: 'Smoothie' },
    { value: 'Breakfast', label: 'Breakfast' },
    { value: 'Lunch', label: 'Lunch' },
    { value: 'Dinner', label: 'Dinner' },
    { value: 'Snack', label: 'Snack' },
    { value: 'Vegetarian', label: 'Vegetarian' },
    { value: 'Vegan', label: 'Vegan' },
    { value: 'Gluten-Free', label: 'Gluten-Free' },
    { value: 'Healthy', label: 'Healthy' },
    { value: 'Fast Food', label: 'Fast Food' },
    { value: 'Fine Dining', label: 'Fine Dining' },
    { value: 'Other', label: 'Other' }
  ]

  useEffect(() => {
    if (editingItem) {
      setFormData({
        name: editingItem.name,
        description: editingItem.description,
        price: editingItem.price.toString(),
        category: editingItem.category,
        image: editingItem.image
      })
    } else {
      setFormData({
        name: '',
        description: '',
        price: '',
        category: '',
        image: '🍽️'
      })
    }
    setFormErrors({})
  }, [editingItem, isOpen])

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

    if (!formData.name.trim()) {
      errors.name = 'Food name is required'
    }

    if (!formData.description.trim()) {
      errors.description = 'Description is required'
    }

    if (!formData.price || isNaN(formData.price) || parseFloat(formData.price) <= 0) {
      errors.price = 'Please enter a valid price'
    }

    if (!formData.category.trim()) {
      errors.category = 'Category is required'
    }

    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    const foodData = {
      name: formData.name.trim(),
      description: formData.description.trim(),
      price: parseFloat(formData.price),
      category: formData.category.trim(),
      image: formData.image
    }

    if (editingItem) {
      dispatch(updateFoodItem({
        id: editingItem.id,
        updates: foodData
      }))
    } else {
      dispatch(addFoodItem(foodData))
    }

    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in" onClick={onClose}>
      <div className="backdrop-blur-sm bg-white/5 border border-white/10 rounded-xl shadow-2xl p-8 w-full max-w-2xl mx-auto animate-scale-in max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-display font-bold bg-gradient-to-r from-white via-blue-200 to-purple-300 bg-clip-text text-transparent tracking-tight">
            {editingItem ? 'Edit Food Item' : 'Add New Food Item'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition-all duration-200"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="name" className="block text-sm font-medium text-white/90">
              Food Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              placeholder="Enter food name"
              required
            />
            {formErrors.name && (
              <div className="text-red-400 text-sm mt-1">{formErrors.name}</div>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="description" className="block text-sm font-medium text-white/90">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none"
              placeholder="Enter food description"
              rows="3"
              required
            />
            {formErrors.description && (
              <div className="text-red-400 text-sm mt-1">{formErrors.description}</div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="price" className="block text-sm font-medium text-white/90">
                Price (₹)
              </label>
              <input
                type="number"
                id="price"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                placeholder="0.00"
                step="0.01"
                min="0"
                required
              />
              {formErrors.price && (
                <div className="text-red-400 text-sm mt-1">{formErrors.price}</div>
              )}
            </div>

            <div className="space-y-2">
              <label htmlFor="category" className="block text-sm font-medium text-white/90">
                Category
              </label>
              <CustomSelect
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                options={foodCategories}
                placeholder="Select a category..."
                required
              />
              {formErrors.category && (
                <div className="text-red-400 text-sm mt-1">{formErrors.category}</div>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <label className="block text-sm font-medium text-white/90">
              Choose an Emoji & Preview Image
            </label>
            
            {/* Image Preview */}
            <div className="flex flex-col items-center space-y-3">
              <div className="w-40 h-32 rounded-xl overflow-hidden border border-white/20 bg-white/5">
                <img 
                  key={formData.image} 
                  src={getFoodImageUrl(formData.image)} 
                  alt="Food preview"
                  className="w-full h-full object-cover"
                  onLoad={(e) => {
                    e.target.style.display = 'block'
                    e.target.nextElementSibling.style.display = 'none'
                  }}
                  onError={(e) => {
                    e.target.style.display = 'none'
                    e.target.nextElementSibling.style.display = 'flex'
                  }}
                />
                <div 
                  className="w-full h-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center text-4xl" 
                  style={{ display: 'none' }}
                >
                  {formData.image}
                </div>
              </div>
              <p className="text-center text-sm text-white/60">
                Preview of {formData.image}
              </p>
            </div>
            
            <div className="grid grid-cols-10 gap-3 p-6 bg-white/5 rounded-xl border border-white/10">
              {foodEmojis.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, image: emoji }))}
                  className={`text-2xl p-3 rounded-lg transition-all duration-200 hover:scale-110 ${
                    formData.image === emoji 
                      ? 'bg-blue-500/30 border border-blue-400/50 shadow-lg' 
                      : 'bg-white/10 hover:bg-white/20'
                  }`}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-white/10 hover:bg-white/20 text-white font-medium px-4 py-3 rounded-lg transition-all duration-200 border border-white/20 hover:border-white/30"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-medium px-4 py-3 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              disabled={loading}
            >
              {loading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                  <span>Processing...</span>
                </div>
              ) : (
                editingItem ? 'Update Food' : 'Add Food'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default FoodModal