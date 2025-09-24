// High-quality food images from Unsplash
export const foodImages = {
  // Pizza
  '🍕': 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&h=600&fit=crop&auto=format&q=80',
  
  // Burger
  '🍔': 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=800&h=600&fit=crop&auto=format&q=80',
  
  // French Fries
  '🍟': 'https://images.unsplash.com/photo-1576107232684-1279f390859f?w=800&h=600&fit=crop&auto=format&q=80',
  
  // Hot Dog
  '🌭': 'https://images.unsplash.com/photo-1612392062798-2306f3431f5d?w=800&h=600&fit=crop&auto=format&q=80',
  
  // Salad
  '🥗': 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&h=600&fit=crop&auto=format&q=80',
  
  // Pasta
  '🍝': 'https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=800&h=600&fit=crop&auto=format&q=80',
  
  // Ramen
  '🍜': 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&h=600&fit=crop&auto=format&q=80',
  
  // Stew
  '🍲': 'https://images.unsplash.com/photo-1547592180-85f173990554?w=800&h=600&fit=crop&auto=format&q=80',
  
  // Paella
  '🥘': 'https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=800&h=600&fit=crop&auto=format&q=80',
  
  // Curry
  '🍛': 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&h=600&fit=crop&auto=format&q=80',
  
  // Sushi
  '🍣': 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800&h=600&fit=crop&auto=format&q=80',
  
  // Shrimp
  '🍤': 'https://images.unsplash.com/photo-1565299585323-38174c9663c7?w=800&h=600&fit=crop&auto=format&q=80',
  
  // Dumplings
  '🥟': 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=800&h=600&fit=crop&auto=format&q=80',
  
  // Cake
  '🍰': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&h=600&fit=crop&auto=format&q=80',
  
  // Cupcake
  '🧁': 'https://images.unsplash.com/photo-1587668178277-295251f900ce?w=800&h=600&fit=crop&auto=format&q=80',
  
  // Cookie
  '🍪': 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=800&h=600&fit=crop&auto=format&q=80',
  
  // Donut
  '🍩': 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&h=600&fit=crop&auto=format&q=80',
  
  // Ice Cream
  '🍦': 'https://images.unsplash.com/photo-1488900128323-21503983a07e?w=800&h=600&fit=crop&auto=format&q=80',
  
  // Soft Drink
  '🥤': 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=800&h=600&fit=crop&auto=format&q=80',
  
  // Coffee
  '☕': 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=600&fit=crop&auto=format&q=80',
  
  // Default food image
  '🍽️': 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&h=600&fit=crop&auto=format&q=80'
}

// Function to get food image URL by emoji
export const getFoodImageUrl = (emoji) => {
  return foodImages[emoji] || foodImages['🍽️']
}

// Function to get random food image
export const getRandomFoodImage = () => {
  const emojis = Object.keys(foodImages)
  const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)]
  return { emoji: randomEmoji, url: foodImages[randomEmoji] }
}