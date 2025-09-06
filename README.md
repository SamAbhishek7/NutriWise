# NutriGen

NutriGen is a web-based application designed to provide users with detailed nutritional information about various food items, helping individuals make informed dietary choices. Leveraging the power of Google Generative AI, NutriGen delivers instant, comprehensive data on macronutrients (protein, fat, carbohydrates), micronutrients (vitamins, minerals), and calorie content. The application also generates personalized meal plans based on user input, ensuring nutritional balance, variety, and enjoyment.

## Table of Contents

- [Features](#features)
- [Technical Requirements](#technical-requirements)
- [Functional Requirements](#functional-requirements)
- [Constraints & Challenges](#constraints--challenges)
- [Getting Started](#getting-started)

## Features

- User registration and login with JWT authentication
- Input forms for dietary preferences, allergies, health goals, and activity levels (low, moderate, high)
- AI-generated personalized meal plans with recipes
- Favorites feature – users can save, view, and remove their favorite meals/recipes
- Detailed nutritional breakdown per meal
- Grocery list generator with export/share functionality
- Real-time nutritional information using Google Generative AI and Nutritionix API

## Technical Requirements

- **Frontend**: React.js, HTML, CSS, JavaScript
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (with Mongoose ODM)
- **APIs**: Google Generative AI, Nutritionix (for food data)
- **Authentication**: JWT (JSON Web Tokens)
- **Hosting**: AWS EC2 (Backend), Vercel/Netlify (Frontend)

## Functional Requirements

- User registration and login system using JWT for secure authentication.
- Input forms for users to provide dietary preferences, allergies, health conditions, activity levels, and taste preferences.
- Save favorites – users can bookmark specific meals/recipes and manage them.
- AI-generated meal plans that cater to the user's specified dietary needs and preferences.
- Detailed nutritional breakdown for each meal, including macronutrients and micronutrients.
- Grocery list generator that provides a list of ingredients needed for the meal plans, with export and share functionality.

## Constraints & Challenges

- Real-time integration of Google Generative AI with Node.js to provide instant nutritional information.
- Ensuring scalability of MongoDB to handle large datasets efficiently.
- Optimizing API response times to provide a seamless user experience.
