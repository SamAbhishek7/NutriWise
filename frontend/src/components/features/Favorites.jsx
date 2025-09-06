import React, { useState, useEffect } from 'react';
import Navbar from '../shared/Navbar';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Loader2, Trash2, Star } from 'lucide-react';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

const Favorites = () => {
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [removingFavorite, setRemovingFavorite] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (!savedUser) {
      toast.error('Please log in to view your favorites');
      navigate('/login');
      return;
    }

    try {
      const userData = JSON.parse(savedUser);
      if (!userData._id) {
        toast.error('Invalid user data. Please log in again');
        navigate('/login');
        return;
      }
      setUser(userData);
      fetchFavorites(userData._id);
    } catch (error) {
      console.error('Error parsing user data:', error);
      toast.error('Error loading user data. Please log in again');
      navigate('/login');
    }
  }, [navigate]);

  const fetchFavorites = async (userId) => {
    try {
      const response = await fetch(`http://localhost:8000/api/favorites/`, {
        credentials: 'include'
      });

      if (!response.ok) {
        throw new Error('Failed to fetch favorites');
      }

      const data = await response.json();
      setFavorites(data);
    } catch (error) {
      console.error('Error fetching favorites:', error);
      toast.error('Failed to load favorites');
    } finally {
      setLoading(false);
    }
  };

  const removeFavorite = async (favoriteIndex) => {
    setRemovingFavorite(favoriteIndex);

    try {
      const response = await fetch(`http://localhost:8000/api/favorites/${favoriteIndex}`, {
        method: 'DELETE',
        credentials: 'include'
      });

      if (!response.ok) {
        throw new Error('Failed to remove favorite');
      }

      // Refresh favorites list
      fetchFavorites(user._id);
      toast.success('Favorite removed successfully');
    } catch (error) {
      console.error('Error removing favorite:', error);
      toast.error('Failed to remove favorite');
    } finally {
      setRemovingFavorite(null);
    }
  };

  const groupFavoritesByMealType = () => {
    const grouped = {
      breakfast: [],
      lunch: [],
      dinner: [],
      snacks: []
    };

    favorites.forEach(favorite => {
      if (grouped[favorite.mealType]) {
        grouped[favorite.mealType].push(favorite);
      }
    });

    return grouped;
  };

  const mealTypeLabels = {
    breakfast: 'Breakfast',
    lunch: 'Lunch',
    dinner: 'Dinner',
    snacks: 'Snacks'
  };

  if (loading) {
    return (
      <div>
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin" />
            <span className="ml-2">Loading favorites...</span>
          </div>
        </div>
      </div>
    );
  }

  const groupedFavorites = groupFavoritesByMealType();

  return (
    <div>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center gap-3 mb-8">
          <Star className="h-8 w-8 text-yellow-500" />
          <h1 className="text-4xl font-bold text-gray-900">My Favorite Meals</h1>
        </div>

        {favorites.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Star className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No favorites yet</h3>
              <p className="text-gray-500 mb-6">
                Start adding meals to your favorites from the meal planner to see them here.
              </p>
              <Button 
                onClick={() => navigate('/meal-planner')}
                className="bg-green-600 hover:bg-green-700"
              >
                Go to Meal Planner
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6">
            {Object.entries(groupedFavorites).map(([mealType, meals]) => (
              meals.length > 0 && (
                <Card key={mealType}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Star className="h-5 w-5 text-yellow-500" />
                      {mealTypeLabels[mealType]} ({meals.length})
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                      {meals.map((favorite, index) => (
                        <div
                          key={`${favorite.name}-${favorite.day}-${favorite.mealType}`}
                          className="border rounded-lg p-4 hover:shadow-md transition-shadow"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex-1">
                              <h4 className="font-medium text-gray-900 mb-1">
                                {favorite.name}
                              </h4>
                              <p className="text-sm text-gray-500 mb-2">
                                {favorite.calories} kcal
                              </p>
                              <p className="text-xs text-gray-400">
                                From {favorite.day}
                              </p>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 p-0 hover:bg-red-50 hover:text-red-600"
                              onClick={() => removeFavorite(favorites.findIndex(f => f.name === favorite.name && f.day === favorite.day && f.mealType === favorite.mealType))}
                              disabled={removingFavorite === index}
                              title="Remove from favorites"
                            >
                              {removingFavorite === index ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                              ) : (
                                <Trash2 className="h-4 w-4" />
                              )}
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Favorites;
