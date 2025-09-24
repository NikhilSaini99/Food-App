import { useState, useEffect, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Edit, Trash2, MoreVertical } from 'lucide-react'
import { deleteFoodItem } from '../store/foodSlice'
import { getFoodImageUrl } from '../utils/foodImages'
import { formatCurrency } from '../utils/currency'
import FoodModal from './FoodModal'

const FoodCard = ({ food }) => {
  const [showDropdown, setShowDropdown] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const dropdownRef = useRef(null)

  const dispatch = useDispatch()
  const { isAuthenticated } = useSelector(state => state.auth)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false)
      }
    }

    if (showDropdown) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showDropdown])

  const handleEdit = () => {
    console.log('Edit clicked for:', food.name)
    setShowEditModal(true)
    setShowDropdown(false)
  }

  const handleDelete = async () => {
    console.log('Delete clicked for:', food.name)
    if (window.confirm('Are you sure you want to delete this food item?')) {
      setIsDeleting(true)
      try {
        dispatch(deleteFoodItem(food.id))
      } finally {
        setIsDeleting(false)
      }
    }
    setShowDropdown(false)
  }

  return (
    <>
      <div className="backdrop-blur-sm bg-white/5 border border-white/10 rounded-xl shadow-2xl p-6 group hover:scale-105 transition-all duration-300 relative overflow-hidden">
        {/* Gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
        
        <div className="relative z-10">
          <div className="aspect-video w-full mb-4 rounded-lg overflow-hidden bg-gradient-to-br from-gray-800/50 to-gray-900/50 flex items-center justify-center">
            <img 
              key={food.image}
              src={getFoodImageUrl(food.image)} 
              alt={food.name}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              onLoad={(e) => {
                e.target.style.display = 'block'
                e.target.nextElementSibling.style.display = 'none'
              }}
              onError={(e) => {
                e.target.style.display = 'none'
                e.target.nextElementSibling.style.display = 'flex'
              }}
            />
            <div className="w-full h-full flex items-center justify-center text-6xl bg-gradient-to-br from-blue-500/20 to-purple-500/20" style={{ display: 'none' }}>
              <span>{food.image}</span>
            </div>
          </div>
          
          <div className="space-y-3">
            <div className="flex justify-between items-start">
              <h3 className="text-xl font-display font-semibold text-white group-hover:text-blue-300 transition-colors duration-200 tracking-tight">{food.name}</h3>
              
              {isAuthenticated && (
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      setShowDropdown(!showDropdown)
                    }}
                    className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition-all duration-200 hover:scale-110"
                    aria-label="More options"
                  >
                    <MoreVertical size={16} />
                  </button>
                  
                  {showDropdown && (
                    <div 
                      className="absolute right-0 top-full mt-2 bg-gray-800/95 backdrop-blur-md border border-white/10 rounded-xl shadow-2xl z-[60] min-w-[160px] overflow-hidden"
                    >
                      <button
                        onClick={handleEdit}
                        className="flex items-center gap-3 w-full px-4 py-3 text-sm text-white/90 hover:bg-white/10 transition-all duration-200 hover:text-white"
                        type="button"
                      >
                        <Edit size={14} />
                        Edit
                      </button>
                      <button
                        onClick={handleDelete}
                        className="flex items-center gap-3 w-full px-4 py-3 text-sm text-red-400 hover:bg-red-500/10 transition-all duration-200 hover:text-red-300 disabled:opacity-50"
                        disabled={isDeleting}
                        type="button"
                      >
                        <Trash2 size={14} />
                        {isDeleting ? 'Deleting...' : 'Delete'}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
            
            <p className="text-white/70 text-sm leading-relaxed line-clamp-2">{food.description}</p>
            
            <div className="flex justify-between items-center pt-2 border-t border-white/10">
              <span className="text-xl font-mono font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
                {formatCurrency(food.price)}
              </span>
              <span className="text-xs px-3 py-1 rounded-full bg-white/10 text-white/80 font-medium">
                {food.category}
              </span>
            </div>
          </div>
        </div>
      </div>

      <FoodModal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        editingItem={food}
      />
    </>
  )
}

export default FoodCard