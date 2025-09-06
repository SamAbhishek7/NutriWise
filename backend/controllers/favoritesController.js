import UserFavorites from "../models/Favorite.js";

// Get all favorites
export const getFavorites = async (req, res) => {
  try {
    const userFavorites = await UserFavorites.findOne({ userId: req.userId });
    const favorites = userFavorites ? userFavorites.favorites : [];
    res.json(favorites);
  } catch (error) {
    console.error("Error fetching favorites:", error);
    res.status(500).json({ message: "Error fetching favorites" });
  }
};

// Toggle favorite (add or remove)
export const toggleFavorite = async (req, res) => {
  try {
    const { name, calories, mealType, day } = req.body;

    if (!req.userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (!name || !calories || !mealType || !day) {
      return res.status(400).json({ message: "Missing required fields: name, calories, mealType, day" });
    }

    let userFavorites = await UserFavorites.findOne({ userId: req.userId });
    
    if (!userFavorites) {
      // Create new user favorites document
      userFavorites = new UserFavorites({
        userId: req.userId,
        favorites: []
      });
    }

    // Check if meal already exists in favorites
    const existingIndex = userFavorites.favorites.findIndex(
      fav => fav.name === name && fav.mealType === mealType && fav.day === day
    );

    let isAdded = false;
    if (existingIndex > -1) {
      // Remove from favorites
      userFavorites.favorites.splice(existingIndex, 1);
      isAdded = false;
    } else {
      // Add to favorites
      userFavorites.favorites.push({
        name,
        calories,
        mealType,
        day
      });
      isAdded = true;
    }

    await userFavorites.save();
    res.json({ isAdded, message: isAdded ? "Added to favorites" : "Removed from favorites" });
  } catch (error) {
    console.error("Error toggling favorite:", error);
    res.status(500).json({ message: "Error toggling favorite" });
  }
};

// Legacy add favorite function for backward compatibility
export const addFavorite = async (req, res) => {
  const result = await toggleFavorite(req, res);
  return result;
};

// Remove favorite by index
export const removeFavorite = async (req, res) => {
  try {
    const { favoriteIndex } = req.params;
    
    const userFavorites = await UserFavorites.findOne({ userId: req.userId });
    
    if (!userFavorites || !userFavorites.favorites[favoriteIndex]) {
      return res.status(404).json({ message: "Favorite not found" });
    }
    
    userFavorites.favorites.splice(favoriteIndex, 1);
    await userFavorites.save();
    
    res.json({ message: "Favorite removed successfully" });
  } catch (error) {
    console.error("Error removing favorite:", error);
    res.status(500).json({ message: "Error removing favorite" });
  }
};

// Check if meal is favorited
export const isFavorite = async (req, res) => {
  try {
    const { name, mealType, day } = req.query;
    
    const userFavorites = await UserFavorites.findOne({ userId: req.userId });
    
    if (!userFavorites) {
      return res.json({ isFavorite: false });
    }
    
    const exists = userFavorites.favorites.some(
      fav => fav.name === name && fav.mealType === mealType && fav.day === day
    );
    
    res.json({ isFavorite: exists });
  } catch (error) {
    console.error("Error checking favorite:", error);
    res.status(500).json({ message: "Error checking favorite" });
  }
};
