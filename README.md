# 🔐 Vault - Password Manager

A modern, secure, and beautiful password manager built with React and Tailwind CSS. Manage your credentials with style and ease.

![Vault Banner](https://img.shields.io/badge/React-19.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1.17-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7.2.2-646CFF?style=for-the-badge&logo=vite&logoColor=white)

## 📋 Table of Contents

- [Features](#-features)
- [Demo](#-demo)
- [Screenshots](#-screenshots)
- [Installation](#-installation)
- [Usage](#-usage)
- [Project Structure](#-project-structure)
- [Technologies Used](#-technologies-used)
- [Requirements](#-requirements)
- [Contributing](#-contributing)
- [License](#-license)
- [Author](#-author)

## ✨ Features

### 🎯 Core Functionality

- **📝 Add Bookmarks**: Store website credentials securely with custom colors
- **🔍 Smart Search**: Real-time search through your bookmarks by name or URL
- **📊 Advanced Sorting**: Sort by name (A-Z/Z-A) or date (newest/oldest)
- **👁️ Password Visibility Toggle**: Show/hide passwords with a single click
- **🎨 Custom Icons**: Auto-generated favicons with your chosen brand colors
- **✅ Form Validation**: Comprehensive field-level validation with helpful error messages

### ⚡ Smart Features

- **🌅 Dynamic Greeting**: Time-based greetings (Morning/Afternoon/Evening/Night)
- **📅 Live Date Display**: Always shows current day, month, and date
- **🔗 URL Intelligence**: Automatically extracts and displays website names from URLs
- **🎯 Empty State Handling**: Beautiful "No bookmarks found" message
- **💾 Instant Updates**: All changes reflect immediately in the UI

### 🎨 Design Features

- **🌙 Dark Theme**: Modern dark UI with gradient backgrounds
- **📱 Fully Responsive**: Works perfectly on mobile, tablet, and desktop
- **✨ Smooth Animations**: Hover effects and transitions throughout
- **🎭 Glass-morphism**: Beautiful backdrop blur effects
- **🎨 Color Picker**: Choose custom colors for each bookmark's favicon

## 🎬 Demo

### Live Features

1. **Add a Bookmark**
   - Enter website URL (e.g., `github.com`)
   - Pick a brand color
   - Select category
   - Add username and password
   - Click "Add Bookmark"

2. **Search Bookmarks**
   - Type in the search bar
   - Results filter instantly
   - Search by name or URL

3. **Sort Bookmarks**
   - Click "Sort by" button
   - Choose sorting method
   - Grid updates immediately

4. **Toggle Password Visibility**
   - Click "Reveal" on any card
   - Password displays in plain text
   - Click "Hide" to obscure again

## 📸 Screenshots

### Main Dashboard
![Dashboard](./screenshots/dashboard.png)
*Clean, modern interface with all your bookmarks*

### Add Bookmark Form
![Add Form](./screenshots/form.png)
*Intuitive form with real-time validation*

### Search & Sort
![Search](./screenshots/search.png)
*Powerful search and sorting capabilities*

## 🚀 Installation

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/rafi983/vault.git
   cd vault
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   Navigate to http://localhost:5173
   ```

## 📖 Usage

### Adding a New Bookmark

1. Fill in the "New Bookmark" form:
   - **Website URL**: Enter the full URL (e.g., `https://github.com`)
   - **Favicon Color**: Pick a color that matches the brand
   - **Category**: Select from Social, Video, Design, etc.
   - **Username**: Your login username or email
   - **Password**: Must be at least 6 characters

2. Click **"Add Bookmark"** to save

3. Your new bookmark appears in the grid below

### Searching Bookmarks

- Type in the search bar at the top
- Results filter as you type
- Search works on both name and URL fields
- Clear the search to see all bookmarks

### Sorting Bookmarks

1. Click the **"Sort by"** button
2. Choose your preferred sorting:
   - Name (A → Z)
   - Name (Z → A)
   - Date (Newest first)
   - Date (Oldest first)
3. Grid reorders automatically

### Managing Passwords

- **View Password**: Click "Reveal" on any bookmark card
- **Hide Password**: Click "Hide" to obscure it again
- Each card maintains its own reveal state

### Form Validation

The form validates:
- ✅ URL format is correct
- ✅ Category is selected
- ✅ Username is not empty
- ✅ Password is at least 6 characters

Error messages appear below each field if validation fails.

## 📁 Project Structure

```
vault/
├── public/
│   └── vite.svg
├── src/
│   ├── assets/
│   │   └── react.svg
│   ├── components/
│   │   ├── BookmarkForm.jsx      # Form with validation
│   │   ├── Footer.jsx             # Footer component
│   │   ├── Header.jsx             # Dynamic header with greeting
│   │   ├── PasswordCard.jsx       # Individual bookmark card
│   │   ├── PasswordCardList.jsx   # Grid of bookmark cards
│   │   ├── SearchBar.jsx          # Search input component
│   │   └── SortMenu.jsx           # Sorting dropdown menu
│   ├── hooks/
│   │   └── useGreeting.js         # Custom hook for time-based greeting
│   ├── utils/
│   │   └── helpers.js             # Utility functions (URL parsing, validation)
│   ├── App.jsx                    # Main app component
│   ├── App.css                    # App-specific styles
│   ├── index.css                  # Global styles with Tailwind
│   └── main.jsx                   # App entry point
├── index.html
├── package.json
├── vite.config.js
├── eslint.config.js
├── tailwind.config.js
└── README.md
```

## 🛠 Technologies Used

### Core

- **React 19.2.0** - UI library with hooks
- **Vite 7.2.2** - Build tool and dev server
- **Tailwind CSS 4.1.17** - Utility-first CSS framework

### Development Tools

- **ESLint** - Code linting and formatting
- **@vitejs/plugin-react** - Fast Refresh support

### Key React Concepts Used

- ✅ Functional Components
- ✅ React Hooks (useState, useEffect, useRef, useMemo)
- ✅ Custom Hooks
- ✅ Props and State Management
- ✅ Conditional Rendering
- ✅ List Rendering with Keys
- ✅ Event Handling
- ✅ Form Handling

## 📋 Requirements

### Functional Requirements

| Requirement | Status | Description |
|------------|--------|-------------|
| Dynamic Greeting | ✅ | Shows time-appropriate greeting (Morning/Afternoon/Evening/Night) |
| Live Date | ✅ | Displays current date in "Day, Month Date" format |
| Form Submission | ✅ | Adds new bookmarks to the list |
| Form Validation | ✅ | Validates all fields with specific rules |
| Field-Level Errors | ✅ | Shows error messages directly below invalid fields |
| Clear Button | ✅ | Resets form and clears errors |
| Bookmark Display | ✅ | Shows bookmarks in responsive grid |
| URL Extraction | ✅ | Automatically extracts site name from URL |
| Password Toggle | ✅ | Individual reveal/hide for each card |
| Search | ✅ | Real-time search by name and URL |
| Sorting | ✅ | Sort by name or date, ascending/descending |

### Technical Requirements

- ✅ No third-party form libraries
- ✅ No third-party date libraries
- ✅ No third-party validation libraries
- ✅ Pure React hooks implementation
- ✅ Vanilla JavaScript for all logic
- ✅ Original design preserved
- ✅ Component-based architecture
- ✅ Clean, maintainable code

## 🏗 Component Architecture

### State Management

```javascript
// App.jsx - Central state
- bookmarks[]        // Array of bookmark objects
- searchQuery       // Current search term
- sortConfig        // Sort field and order
```

### Data Flow

```
App.jsx (Parent)
    ↓ props
    ├─→ Header (greeting hook)
    ├─→ BookmarkForm (onAddBookmark callback)
    ├─→ SearchBar (search + sort state)
    └─→ PasswordCardList (bookmarks + filters)
            ↓ maps to
            └─→ PasswordCard (individual items)
```

### Custom Utilities

**helpers.js**
- `extractDomain(url)` - Parse domain from URL
- `extractSiteName(url)` - Get capitalized site name
- `getInitials(name)` - First 2 characters for icon
- `isValidUrl(url)` - URL format validation
- `isValidPassword(password)` - Password length check

**useGreeting.js**
- Returns time-based greeting
- Returns formatted date
- Updates every minute

## 🎨 Styling Approach

### Tailwind CSS Utility Classes

- **Colors**: Neutral palette with blue accents
- **Borders**: Rounded corners (rounded-2xl, rounded-3xl)
- **Backgrounds**: Gradients and glass-morphism effects
- **Shadows**: Multiple layers for depth
- **Spacing**: Consistent padding and gaps
- **Typography**: Varied font sizes and weights

### Responsive Design

```css
/* Mobile-first approach */
grid-cols-1          /* Mobile: 1 column */
md:grid-cols-2       /* Tablet: 2 columns */
xl:grid-cols-3       /* Desktop: 3 columns */
```

## 🔒 Security Considerations

> ⚠️ **Important**: This is a front-end only demo application.

For production use, consider:

1. **Backend Storage**: Store passwords encrypted on a secure server
2. **Authentication**: Add user login and authentication
3. **Encryption**: Use proper encryption for password storage
4. **HTTPS**: Always use HTTPS in production
5. **Password Hashing**: Never store plain-text passwords

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. **Fork the repository**
   ```bash
   git clone https://github.com/rafi983/vault.git
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```

3. **Commit your changes**
   ```bash
   git commit -m 'Add some amazing feature'
   ```

4. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```

5. **Open a Pull Request**

### Development Guidelines

- Follow existing code style
- Write clean, readable code
- Comment complex logic
- Test your changes thoroughly
- Update README if needed

## 🐛 Bug Reports

Found a bug? Please open an issue with:

- Clear description of the problem
- Steps to reproduce
- Expected behavior
- Screenshots (if applicable)
- Browser and OS information

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Rafi**

- GitHub: [@rafi983](https://github.com/rafi983)
- Project Link: [https://github.com/rafi983/vault](https://github.com/rafi983/vault)

## 🙏 Acknowledgments

- Design inspiration from modern password managers
- Learn with Sumit for the original design template
- React and Tailwind CSS communities
- All contributors who help improve this project

## 📞 Support

If you like this project, please ⭐️ star the repository!

For questions or support:
- Open an issue on GitHub
- Check existing issues and discussions

---

<div align="center">

**Made with ❤️ by [Rafi](https://github.com/rafi983)**

*Secure your digital life, one bookmark at a time* 🔐

</div>

