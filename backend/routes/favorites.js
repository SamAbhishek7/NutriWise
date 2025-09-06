import express from "express";
import { addFavorite, getFavorites, removeFavorite, toggleFavorite, isFavorite } from "../controllers/favoritesController.js";
import isAuthenticated from "../middleware/authMiddleware.js";


const router = express.Router();

router.post("/add", isAuthenticated, addFavorite);
router.post("/toggle", isAuthenticated, toggleFavorite);
router.get("/check", isAuthenticated, isFavorite);
router.get("/", isAuthenticated, getFavorites);
router.delete("/:favoriteIndex", isAuthenticated, removeFavorite);


export default router;
