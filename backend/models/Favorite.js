import mongoose from "mongoose";

const FavoriteItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  calories: { type: Number, required: true },
  mealType: { type: String, required: true },
  day: { type: String, required: true },
  addedAt: { type: Date, default: Date.now }
});

const UserFavoritesSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    favorites: [FavoriteItemSchema]
  },
  { timestamps: true }
);

export default mongoose.model("UserFavorites", UserFavoritesSchema);
