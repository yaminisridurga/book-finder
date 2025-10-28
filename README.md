# 📚 Book Finder

A simple and responsive **React + Vite** application that allows users to search for books using the **Open Library API**.  
Built for Alex — a college student who loves discovering new books easily.

---

## 🚀 Features

- 🔎 Search books by title  
- 🖼️ Display book cover, title, author, and publish year  
- 💡 Loading and empty search states  
- 📱 Responsive grid layout for results  
- ⚡ Built using **Vite + React** and **Open Library API**

---

## 🛠️ Tech Stack

- **Frontend:** React (Vite)
- **Styling:** Plain CSS
- **API:** [Open Library Search API](https://openlibrary.org/developers/api)
- **State Management:** React useState hooks
- **Data Fetching:** Fetch API

---

## 📦 Folder Structure

```

book-finder/
│
├── public/
│   └── index.html
│
├── src/
│   ├── api/
│   │   └── openLibraryAPI.js        # API fetch logic
│   │
│   ├── components/
│   │   ├── SearchBar.jsx            # Search input and button
│   │   ├── BookCard.jsx             # Displays individual book info
│   │   └── BookList.jsx             # Renders a grid of books
│   │
│   ├── pages/
│   │   └── Home.jsx                 # Main page with search + results
│   │
│   ├── styles/
│   │   ├── App.css
│   │   ├── SearchBar.css
│   │   ├── BookCard.css
│   │   └── BookList.css
│   │
│   ├── App.jsx                      # Entry component
│   └── main.jsx                     # Vite entry point
│
└── package.json

````

---

## ⚙️ Installation & Setup

Follow these steps to set up the app locally:

```bash
# 1️⃣ Clone this repository
git clone https://github.com/yaminisridurga/book-finder.git
cd book-finder

# 2️⃣ Install dependencies
npm install

# 3️⃣ Run the app
npm run dev
````

Then open the URL shown in your terminal (e.g., `http://localhost:5173/`).

---

## 🔗 API Used

**Open Library Search API:**

```bash
https://openlibrary.org/search.json?title={bookTitle}
```

Each book result includes metadata such as:

* `title`
* `author_name`
* `first_publish_year`
* `cover_i` (used to fetch cover image)

**Book Cover URL Example:**

```
https://covers.openlibrary.org/b/id/{cover_i}-M.jpg
```

---

## 🎨 Styling Overview

* Clean and simple CSS design
* Responsive grid using `display: grid`
* Hover animations on book cards
* Modern font with `Segoe UI`

---

## 🧠 Future Enhancements

Here are some ideas to expand the app:

* ⭐ Add pagination support
* ❤️ Add “Favorite Books” using `localStorage`
* 🎚️ Filter by author or year
* 🌗 Add dark/light mode toggle
* ⚡ Integrate with more APIs (e.g., Google Books)

---

## 👩‍💻 Developer

**Yamini Sri Durga**
Frontend Developer | MERN Stack Enthusiast
✨ Passionate about building modern and sustainable web applications.

---