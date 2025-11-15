# 🎬 MovieFlix – JavaScript Mini Project  
### A Netflix-Style Web Application  
#### Developed by: Rushi Parhad  
#### Course: JavaScript Practical Mini Project  
---

## 📌 **Project Overview**

MovieFlix is a **fully functional, front-end Netflix-style web application** built using  
**HTML, CSS, and pure JavaScript (ES6+).**  
The project includes a **dynamic movie slider**, category filters, search functionality,  
"Add to My List" playlist, movie trailers modal, auto-hero banner, and JSON-based  
movie rendering — all without using any backend.

The design closely matches Netflix’s UI style, providing a clean, modern,  
responsive experience across devices.

This project covers **all 11 JavaScript practicals**, and **each practical is clearly  
commented inside the `main.js` file**, exactly as per academic submission guidelines.

---

## 🎯 **Project Objectives**

- Build a multi-page JavaScript application.
- Implement ES6+ JavaScript concepts in a real project.
- Use DOM manipulation to generate dynamic UI components.
- Load external JSON content (movies.json) and render it dynamically.
- Apply localStorage and sessionStorage for watchlist & preferences.
- Implement a movie slider using timers.
- Create a fully functional Netflix-like interface.

---

# 🚀 **Major Features of MovieFlix**

### ✅ **1. Big Netflix-Style Auto-Slider (Hero Section)**
- Automatically changes movie banners every 4.5 seconds  
- Uses `setInterval()` → **Practical 11**  
- Background images change along with title/description

### ✅ **2. Dynamic Movie Rows**
- Each row like *Trending*, *Action*, *Top Rated*, etc.  
- Auto-generated using JS and array filters  
- Uses `.filter()`, `.map()`, `.forEach()` → **Practical 5**

### ✅ **3. Movie Trailer Modal**
- Playing a movie opens the trailer inside a modal  
- Autoplay enabled  
- Modal closes on Escape key

### ✅ **4. “Add to My List” System**
- Saves movies to user’s watchlist  
- Uses **localStorage** and **sessionStorage**  
- Implements **Practical 9**

### ✅ **5. Search Functionality**
- Real-time search  
- Filters by movie title or genre  
- Uses `.includes()` & string functions → **Practical 6**

### ✅ **6. Categories Page**
- Auto-generated buttons based on unique genres  
- Clicking a category filters movies dynamically  

### ✅ **7. Profile & Theme System**
- Quick Sign-In using sessionStorage  
- Theme selection (Dark / Light) saved using localStorage  
- Applies automatically on next visit

### ✅ **8. JSON Data Rendering**
- All movies loaded from `data/movies.json`  
- Fetched using `fetch()` API → **Practical 10**

### ✅ **9. Fully Responsive Netflix UI**
- Big hero banner  
- Hover effects  
- Responsive rows  
- Smooth scrolling  
- Clean typography  

---

# 📚 **How the 11 Practicals Are Covered**

All practical requirements have been implemented and **SHORT comments are added**  
directly below respective code lines inside `main.js`.  

| Practical No. | Topic | Covered In |
|--------------|--------|------------|
| 1 | JS Setup & Console | main.js (debug/logging) |
| 2 | Variables & ES6 | let/const, template literals, arrow functions |
| 3 | Conditionals & Loops | if/else, forEach loops, slider logic |
| 4 | Functions & Error Handling | async functions, try-catch |
| 5 | Arrays & HOFs | filter(), map(), find(), forEach() |
| 6 | Strings & Regex | search functionality & text matching |
| 7 | DOM Manipulation | dynamic creation of all rows & cards |
| 8 | Forms & Validation | login/profile modal |
| 9 | Web Storage | watchlist, profile, theme |
| 10 | JSON & Mini API | fetching movies.json |
| 11 | Timers | auto hero slider |

➡ **All practicals are clearly marked inside `main.js` using comments like:**  
```js
// Practical 5: filter()
