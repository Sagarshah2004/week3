# week3

# 📚 Interactive Book Showcase

A modern React application that fetches books from the Google Books API, allows users to search, view details, and manage favorite books.

---

## 🚀 Features

* 📖 Fetch books from Google Books API
* 🔍 Search books by title or author
* 📚 View detailed information of each book
* ❤️ Add/Remove books from Favorites
* 💾 Persist favorites using localStorage
* ⭐ Favorites page to view saved books
* 🧭 Navigation using React Router
* 🎨 Styled UI with external CSS
* 📌 Responsive layout with Navbar and Footer

---

## 🛠️ Tech Stack

* **React.js**
* **React Router DOM**
* **Axios**
* **JavaScript (ES6)**
* **CSS (External Styling)**
* **Google Books API**

---

## 📂 Project Structure

```id="o0ghpb"
src/
 ├── components/
 │    ├── Navbar.js
 │    ├── Footer.js
 │    ├── BookCard.js
 │
 ├── pages/
 │    ├── Home.js
 │    ├── BookDetail.js
 │    ├── Favorites.js
 │
 ├── styles/
 │    └── style.css
 │
 ├── App.js
 ├── index.js
```

---

## ⚙️ Installation & Setup

1. Clone the repository:

```id="u6ok42"
git clone <your-repo-link>
```

2. Navigate to project folder:

```id="2hzdu4"
cd book-showcase
```

3. Install dependencies:

```id="cj3sfa"
npm install
```

4. Run the application:

```id="lwjq7h"
npm start
```

---

## 🌐 API Used

* Google Books API
* Endpoint:

```id="c4g0o8"
https://www.googleapis.com/books/v1/volumes?q=searchTerm
```

---

## 🔗 Routes

| Route        | Description                 |
| ------------ | --------------------------- |
| `/`          | Displays list of books      |
| `/books/:id` | Displays detailed book info |
| `/favorites` | Displays favorite books     |

---

## 📸 Functionality

### 🔍 Search

* Users can search books dynamically
* API updates results based on query

### 📖 Book Details

* Displays title, author, description, and image
* Uses dynamic routing (`useParams`)

### ❤️ Favorites

* Add/remove books from favorites
* Stored in localStorage
* UI updates dynamically

---

## ✨ Enhancements Implemented

* Toggle favorite button (Add/Remove)
* Prevent duplicate favorites
* Loading and error handling
* Responsive card layout
* Navbar + Footer for better navigation

---

## 🎯 Learning Outcomes

* Working with APIs using Axios
* Managing state with useState & useEffect
* Implementing routing with React Router
* Using localStorage for persistence
* Building reusable components
* Handling errors and loading states

---

## 👨‍💻 Author

**Sagar Kumar sha**

---

## 📌 Notes

This project was developed as part of a React assignment to demonstrate API integration, state management, and routing.

---

## ⭐ Future Improvements

* 🔍 Add debounce search
* 🌙 Add dark mode
* ❤️ Add favorite icon toggle (without reload)
* 📡 Add pagination
* 🚀 Deploy on Netlify / Vercel

---
