import { useSelector } from 'react-redux'
import FoodCard from './FoodCard'

const FoodGrid = () => {
  const { items, loading } = useSelector(state => state.food)
  const { isAuthenticated } = useSelector(state => state.auth)

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-8 w-8 border-2 border-blue-500 border-t-transparent"></div>
          <span className="ml-3 text-white/80">Loading food items...</span>
        </div>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center py-20">
          <div className="text-8xl mb-8 animate-bounce">🍽️</div>
          <h1 className="text-4xl font-bold mb-4 text-white">Welcome to Your Food Menu!</h1>
          <p className="text-white/70 mb-8 text-lg max-w-md mx-auto">
            {isAuthenticated 
              ? "Let's start by adding your first delicious food item to get things cooking!" 
              : "Sign in to start building your amazing food menu and manage your culinary offerings."
            }
          </p>
          {isAuthenticated && (
            <div className="flex justify-center">
              <button
                onClick={() => {
                  // This will trigger the "Add Food" functionality from the Header
                  const addFoodBtn = document.querySelector('[data-add-food]');
                  if (addFoodBtn) addFoodBtn.click();
                }}
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center gap-3"
              >
                <span className="text-2xl">➕</span>
                Add Your First Food Item
              </button>
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="py-8">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-5xl font-display font-bold mb-3 bg-gradient-to-r from-white via-blue-200 to-purple-300 bg-clip-text text-transparent tracking-tight">Our Menu</h1>
            <p className="text-white/60 text-lg">
              Discover delicious food items ({items.length} item{items.length !== 1 ? 's' : ''})
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {items.map((food) => (
            <FoodCard key={food.id} food={food} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default FoodGrid