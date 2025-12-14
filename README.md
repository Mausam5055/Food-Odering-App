<div align="center">

# 🍔 Fast Food Ordering Application

### A Modern React Native Food Delivery Mobile App

[![React Native](https://img.shields.io/badge/React%20Native-0.81.5-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo-54.0.29-000020?style=for-the-badge&logo=expo&logoColor=white)](https://expo.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Appwrite](https://img.shields.io/badge/Appwrite-Backend-F02E65?style=for-the-badge&logo=appwrite&logoColor=white)](https://appwrite.io/)
[![License](https://img.shields.io/badge/License-Private-red?style=for-the-badge)](LICENSE)

<p align="center">
  <img src="./assets/images/logo.png" alt="Fast Food Logo" width="200"/>
</p>

_A feature-rich food ordering mobile application built with React Native and Appwrite, offering seamless browsing, customization, and checkout experiences._

[Features](#-features) • [Tech Stack](#-tech-stack) • [Architecture](#-architecture) • [Installation](#-installation) • [Configuration](#️-configuration) • [Usage](#-usage)

</div>

---

## 📱 Overview

**Fast Food Ordering App** is a cross-platform mobile application that enables users to browse menus, customize their orders, manage their cart, and complete purchases with an intuitive and modern interface. Built with React Native and powered by Appwrite for backend services, this app demonstrates best practices in mobile development including state management, authentication, and real-time data synchronization.

### 🎯 Key Highlights

- 🔐 **Secure Authentication** - Email/password authentication with Appwrite
- 🍕 **Dynamic Menu** - Real-time menu browsing with categories and search
- 🛒 **Smart Cart Management** - Advanced cart with customizations support
- 🎨 **Modern UI/UX** - Built with NativeWind (TailwindCSS for React Native)
- 📊 **State Management** - Efficient state handling with Zustand
- 🔍 **Advanced Search & Filtering** - Find your favorite food quickly
- 👤 **User Profiles** - Manage personal information and preferences
- 📱 **Cross-Platform** - Runs on iOS, Android, and Web

---

## ✨ Features

### 🔑 Authentication System

- **Sign Up** - Create new accounts with email and password
- **Sign In** - Secure login with session management
- **Auto Avatar** - Automatic avatar generation based on user initials
- **Persistent Sessions** - Stay logged in across app restarts

### 🍔 Menu & Food Items

- **Category Browsing** - Browse food by categories (Burgers, Pizza, Salad, Drinks, etc.)
- **Search Functionality** - Real-time search with debouncing
- **Item Details** - View nutritional info (calories, protein), ratings, and descriptions
- **High-Quality Images** - Beautiful food imagery for each item

### 🛒 Shopping Cart

- **Add to Cart** - Add items with customizations
- **Quantity Management** - Increase/decrease quantities
- **Customization Support** - Add toppings, extras, and modifications
- **Price Calculation** - Automatic calculation including customizations
- **Cart Persistence** - Cart state maintained with Zustand

### 👤 User Profile

- **Profile Information** - View and manage user details
- **Avatar Display** - Personalized user avatars
- **Account Management** - Edit profile information
- **Logout** - Secure session termination

### 🔍 Search & Filter

- **Real-time Search** - Instant search results as you type
- **Category Filters** - Filter menu by food categories
- **Debounced Queries** - Optimized search performance

---

## 🛠 Tech Stack

### Frontend Technologies

| Technology           | Version | Purpose                          |
| -------------------- | ------- | -------------------------------- |
| **React Native**     | 0.81.5  | Cross-platform mobile framework  |
| **Expo**             | 54.0.29 | Development platform and tooling |
| **TypeScript**       | 5.8.3   | Type-safe JavaScript             |
| **NativeWind**       | 4.1.23  | TailwindCSS for React Native     |
| **Expo Router**      | 6.0.19  | File-based navigation            |
| **React Navigation** | 7.1.6   | Navigation infrastructure        |

### Backend & Services

| Service                | Purpose                     |
| ---------------------- | --------------------------- |
| **Appwrite**           | Backend-as-a-Service (BaaS) |
| **Appwrite Account**   | User authentication         |
| **Appwrite Databases** | NoSQL document database     |
| **Appwrite Storage**   | File storage for images     |
| **Appwrite Avatars**   | Avatar generation           |

### State Management & Libraries

| Library                     | Version | Purpose                      |
| --------------------------- | ------- | ---------------------------- |
| **Zustand**                 | 5.0.6   | Lightweight state management |
| **React Native Reanimated** | 3.15.5  | Advanced animations          |
| **Expo Image**              | 3.0.11  | Optimized image component    |
| **use-debounce**            | 10.0.5  | Debounced values/callbacks   |

### Development Tools

| Tool            | Version | Purpose          |
| --------------- | ------- | ---------------- |
| **ESLint**      | 9.25.0  | Code linting     |
| **Prettier**    | Latest  | Code formatting  |
| **TailwindCSS** | 3.4.17  | CSS framework    |
| **Sentry**      | 7.2.0   | Error monitoring |

---

## 🏗 Architecture

### System Architecture

```mermaid
graph TB
    subgraph "Mobile Application"
        A[React Native App]
        B[Expo Router Navigation]
        C[UI Components]
        D[State Management Zustand]
    end

    subgraph "Backend Services - Appwrite"
        E[Authentication Service]
        F[Database Service]
        G[Storage Service]
        H[Avatar Service]
    end

    subgraph "Data Layer"
        I[(Users Collection)]
        J[(Menu Collection)]
        K[(Categories Collection)]
        L[(Customizations Collection)]
        M[Storage Bucket]
    end

    A --> B
    B --> C
    C --> D

    A --> E
    A --> F
    A --> G
    A --> H

    E --> I
    F --> I
    F --> J
    F --> K
    F --> L
    G --> M

    style A fill:#61DAFB,stroke:#000,stroke-width:2px,color:#000
    style E fill:#F02E65,stroke:#000,stroke-width:2px,color:#fff
    style F fill:#F02E65,stroke:#000,stroke-width:2px,color:#fff
    style G fill:#F02E65,stroke:#000,stroke-width:2px,color:#fff
    style H fill:#F02E65,stroke:#000,stroke-width:2px,color:#fff
```

### Application Flow

```mermaid
flowchart TD
    Start([App Launch]) --> CheckAuth{User Authenticated?}

    CheckAuth -->|No| Login[Login/Signup Screen]
    CheckAuth -->|Yes| Home[Home Screen]

    Login --> CreateAccount[Create Account]
    Login --> SignIn[Sign In]

    CreateAccount --> AuthSuccess{Auth Success?}
    SignIn --> AuthSuccess

    AuthSuccess -->|Yes| Home
    AuthSuccess -->|No| Error1[Show Error]
    Error1 --> Login

    Home --> Browse[Browse Menu]
    Browse --> Search[Search Items]
    Browse --> Filter[Filter by Category]

    Search --> ViewItem[View Item Details]
    Filter --> ViewItem

    ViewItem --> Customize[Add Customizations]
    Customize --> AddCart[Add to Cart]

    AddCart --> CartUpdate[Update Cart State Zustand]
    CartUpdate --> ContinueShopping{Continue Shopping?}

    ContinueShopping -->|Yes| Browse
    ContinueShopping -->|No| ViewCart[View Cart]

    ViewCart --> ModifyCart{Modify Cart?}
    ModifyCart -->|Yes| UpdateQty[Update Quantities]
    ModifyCart -->|No| Checkout[Proceed to Checkout]

    UpdateQty --> ViewCart

    Home --> Profile[View Profile]
    Profile --> EditProfile[Edit Info]
    Profile --> Logout[Logout]

    Logout --> Login

    style Home fill:#90EE90,stroke:#000,stroke-width:2px
    style AddCart fill:#FFD700,stroke:#000,stroke-width:2px
    style Checkout fill:#FF6347,stroke:#000,stroke-width:2px,color:#fff
    style Login fill:#87CEEB,stroke:#000,stroke-width:2px
```

### Database Schema

```mermaid
erDiagram
    USERS ||--o{ CARTS : "has"
    MENU ||--o{ CART_ITEMS : "contains"
    CATEGORIES ||--o{ MENU : "includes"
    CUSTOMIZATIONS ||--o{ MENU_CUSTOMIZATIONS : "links"
    MENU ||--o{ MENU_CUSTOMIZATIONS : "has"
    CART_ITEMS ||--o{ CART_CUSTOMIZATIONS : "includes"

    USERS {
        string id PK
        string accountId
        string name
        string email
        string avatar
        datetime createdAt
    }

    MENU {
        string id PK
        string name
        decimal price
        string image_url
        string description
        int calories
        int protein
        decimal rating
        string type
        array categories FK
    }

    CATEGORIES {
        string id PK
        string name
        string description
    }

    CUSTOMIZATIONS {
        string id PK
        string name
        decimal price
        string type
    }

    MENU_CUSTOMIZATIONS {
        string menuId FK
        string customizationId FK
    }

    CART_ITEMS {
        string id
        string menuId FK
        string name
        decimal price
        string image_url
        int quantity
    }

    CART_CUSTOMIZATIONS {
        string id
        string name
        decimal price
        string type
    }
```

### Component Hierarchy

```mermaid
graph TD
    App[App Root] --> Layout[_layout.tsx]

    Layout --> Auth[Auth Layout]
    Layout --> Tabs[Tabs Layout]

    Auth --> SignIn[sign-in.tsx]
    Auth --> SignUp[sign-up.tsx]

    Tabs --> Home[index.tsx Home]
    Tabs --> Search[search.tsx]
    Tabs --> Cart[cart.tsx]
    Tabs --> Profile[profile.tsx]

    Home --> MenuCard[MenuCard Component]
    Home --> Filter[Filter Component]
    Home --> SearchBar[SearchBar Component]

    Search --> SearchBar2[SearchBar Component]
    Search --> MenuCard2[MenuCard Component]

    Cart --> CartItem[CartItem Component]
    Cart --> CartButton[CartButton Component]

    SignIn --> CustomInput[CustomInput Component]
    SignIn --> CustomButton[CustomButton Component]
    SignUp --> CustomInput2[CustomInput Component]
    SignUp --> CustomButton2[CustomButton Component]

    Profile --> CustomHeader[CustomHeader Component]

    style App fill:#4A90E2,stroke:#000,stroke-width:3px,color:#fff
    style Tabs fill:#7ED321,stroke:#000,stroke-width:2px
    style Auth fill:#F5A623,stroke:#000,stroke-width:2px
```

---

## 📂 Folder Structure

```
food_ordering-main/
├── 📁 app/                      # Application screens (Expo Router)
│   ├── 📁 (auth)/              # Authentication screens
│   │   ├── sign-in.tsx         # Sign in screen
│   │   ├── sign-up.tsx         # Sign up screen
│   │   └── _layout.tsx         # Auth layout
│   ├── 📁 (tabs)/              # Tab-based screens
│   │   ├── index.tsx           # Home/Menu screen
│   │   ├── search.tsx          # Search screen
│   │   ├── cart.tsx            # Shopping cart
│   │   ├── profile.tsx         # User profile
│   │   └── _layout.tsx         # Tabs layout
│   ├── _layout.tsx             # Root layout
│   └── globals.css             # Global styles
│
├── 📁 components/               # Reusable UI components
│   ├── MenuCard.tsx            # Food item card
│   ├── CartItem.tsx            # Cart item component
│   ├── CartButton.tsx          # Cart action button
│   ├── CustomButton.tsx        # Custom button
│   ├── CustomInput.tsx         # Custom input field
│   ├── CustomHeader.tsx        # Custom header
│   ├── Filter.tsx              # Category filter
│   └── SearchBar.tsx           # Search input
│
├── 📁 lib/                      # Library code & utilities
│   ├── appwrite.ts             # Appwrite configuration & API
│   └── utils.ts                # Helper functions
│
├── 📁 store/                    # State management (Zustand)
│   ├── cart.store.ts           # Cart state management
│   └── auth.store.ts           # Auth state management
│
├── 📁 constants/                # App constants
│   └── index.ts                # Exported constants
│
├── 📁 assets/                   # Static assets
│   ├── 📁 images/              # Image assets
│   ├── 📁 icons/               # Icon assets
│   └── 📁 fonts/               # Font files
│
├── 📁 scripts/                  # Utility scripts
│   ├── seed.js                 # Database seeding
│   ├── seed-node.js            # Node seed script
│   └── run-seed.ts             # TypeScript seed runner
│
├── 📄 type.d.ts                # TypeScript type definitions
├── 📄 .env                     # Environment variables
├── 📄 .env.example             # Environment template
├── 📄 package.json             # Dependencies
├── 📄 tsconfig.json            # TypeScript config
├── 📄 tailwind.config.js       # TailwindCSS config
├── 📄 babel.config.js          # Babel config
├── 📄 metro.config.js          # Metro bundler config
└── 📄 app.json                 # Expo configuration
```

---

## 🚀 Installation

### Prerequisites

Ensure you have the following installed on your system:

| Requirement          | Version | Installation                          |
| -------------------- | ------- | ------------------------------------- |
| **Node.js**          | ≥ 18.x  | [Download](https://nodejs.org/)       |
| **npm**              | ≥ 9.x   | Comes with Node.js                    |
| **Expo CLI**         | Latest  | `npm install -g expo-cli`             |
| **Git**              | Latest  | [Download](https://git-scm.com/)      |
| **Appwrite Account** | -       | [Sign Up](https://cloud.appwrite.io/) |

### Development Environment

Choose your preferred development setup:

**Option 1: Physical Device**

- Install [Expo Go](https://expo.dev/client) app on your iOS/Android device
- Ensure device is on the same network as your development machine

**Option 2: Emulator/Simulator**

- **iOS**: Install Xcode (macOS only)
- **Android**: Install Android Studio and configure emulator

### Step-by-Step Setup

#### 1️⃣ Clone the Repository

```bash
git clone <repository-url>
cd food_ordering-main
```

#### 2️⃣ Install Dependencies

```bash
npm install
```

#### 3️⃣ Set Up Appwrite Backend

1. **Create Appwrite Project**

   - Go to [Appwrite Console](https://cloud.appwrite.io/)
   - Create a new project
   - Copy your **Project ID**

2. **Create Database**

   - Navigate to Databases → Create Database
   - Name it "food_ordering"
   - Copy the **Database ID**

3. **Create Collections**

   Create the following collections with these attributes:

   **Collection: `users`**
   | Attribute | Type | Size | Required |
   |-----------|------|------|----------|
   | `accountId` | String | 255 | Yes |
   | `name` | String | 255 | Yes |
   | `email` | Email | 255 | Yes |
   | `avatar` | URL | 2000 | No |

   **Collection: `categories`**
   | Attribute | Type | Size | Required |
   |-----------|------|------|----------|
   | `name` | String | 100 | Yes |
   | `description` | String | 500 | No |

   **Collection: `menu`**
   | Attribute | Type | Size | Required |
   |-----------|------|------|----------|
   | `name` | String | 255 | Yes |
   | `price` | Float | - | Yes |
   | `image_url` | URL | 2000 | Yes |
   | `description` | String | 1000 | No |
   | `calories` | Integer | - | No |
   | `protein` | Integer | - | No |
   | `rating` | Float | - | No |
   | `type` | String | 100 | No |
   | `categories` | String[] | - | No |

   **Collection: `customizations`**
   | Attribute | Type | Size | Required |
   |-----------|------|------|----------|
   | `name` | String | 255 | Yes |
   | `price` | Float | - | Yes |
   | `type` | String | 100 | Yes |

   **Collection: `menu_customizations`**
   | Attribute | Type | Size | Required |
   |-----------|------|------|----------|
   | `menuId` | String | 255 | Yes |
   | `customizationId` | String | 255 | Yes |

4. **Set Permissions**

   For each collection, set permissions:

   - **Role**: Any
   - **Permissions**: Read, Create, Update

5. **Create Storage Bucket**

   - Go to Storage → Create Bucket
   - Name it "food-images"
   - Copy the **Bucket ID**
   - Set permissions: Any (Read, Create)

6. **Enable Authentication**
   - Go to Auth → Settings
   - Enable **Email/Password** authentication

#### 4️⃣ Configure Environment Variables

Create a `.env` file in the root directory:

```env
# Appwrite Configuration
EXPO_PUBLIC_APPWRITE_PROJECT_ID=your_project_id
EXPO_PUBLIC_APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
EXPO_PUBLIC_APPWRITE_DATABASE_ID=your_database_id
EXPO_PUBLIC_APPWRITE_BUCKET_ID=your_bucket_id

# Collection IDs
EXPO_PUBLIC_APPWRITE_USER_COLLECTION_ID=users
EXPO_PUBLIC_APPWRITE_CATEGORIES_COLLECTION_ID=categories
EXPO_PUBLIC_APPWRITE_MENU_COLLECTION_ID=menu
EXPO_PUBLIC_APPWRITE_CUSTOMIZATIONS_COLLECTION_ID=customizations
EXPO_PUBLIC_APPWRITE_MENU_CUSTOMIZATIONS_COLLECTION_ID=menu_customizations
```

> 💡 **Tip**: You can copy `.env.example` and fill in your values

#### 5️⃣ Seed the Database (Optional)

Populate your database with sample menu data:

```bash
npm run seed
```

This will create:

- Sample categories (Burgers, Pizza, Salads, Drinks, Sides)
- Menu items with images, prices, and nutritional info
- Customization options (toppings, extras, sizes)

#### 6️⃣ Start the Development Server

```bash
npm start
```

Or use specific platforms:

```bash
# Start with platform selection
npm run android    # Run on Android
npm run ios        # Run on iOS
npm run web        # Run on Web
```

#### 7️⃣ Scan QR Code

- Open **Expo Go** app on your device
- Scan the QR code from the terminal
- App will bundle and open on your device

---

## ⚙️ Configuration

### Environment Variables Reference

| Variable                                                 | Description                    | Example                        |
| -------------------------------------------------------- | ------------------------------ | ------------------------------ |
| `EXPO_PUBLIC_APPWRITE_PROJECT_ID`                        | Appwrite project identifier    | `68bc297200147ea76f5b`         |
| `EXPO_PUBLIC_APPWRITE_ENDPOINT`                          | Appwrite API endpoint          | `https://cloud.appwrite.io/v1` |
| `EXPO_PUBLIC_APPWRITE_DATABASE_ID`                       | Database identifier            | `693e5423001bb5fdb76a`         |
| `EXPO_PUBLIC_APPWRITE_BUCKET_ID`                         | Storage bucket identifier      | `693e54fe0027d0ab4fd6`         |
| `EXPO_PUBLIC_APPWRITE_USER_COLLECTION_ID`                | Users collection name          | `users`                        |
| `EXPO_PUBLIC_APPWRITE_CATEGORIES_COLLECTION_ID`          | Categories collection name     | `categories`                   |
| `EXPO_PUBLIC_APPWRITE_MENU_COLLECTION_ID`                | Menu items collection name     | `menu`                         |
| `EXPO_PUBLIC_APPWRITE_CUSTOMIZATIONS_COLLECTION_ID`      | Customizations collection name | `customizations`               |
| `EXPO_PUBLIC_APPWRITE_MENU_CUSTOMIZATIONS_COLLECTION_ID` | Menu-customization mapping     | `menu_customizations`          |

### Expo Configuration

Key settings in `app.json`:

```json
{
  "expo": {
    "name": "fast_food",
    "slug": "fast_food",
    "version": "1.0.0",
    "orientation": "portrait",
    "scheme": "fastfood",
    "newArchEnabled": true
  }
}
```

### TailwindCSS Configuration

Customize theme in `tailwind.config.js`:

```javascript
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#FF6347",
        secondary: "#FFA500",
      },
    },
  },
};
```

---

## 📖 Usage

### User Authentication

#### Sign Up Flow

1. Launch the app
2. Tap **"Create Account"**
3. Fill in:
   - Full Name
   - Email Address
   - Password (min 8 characters)
4. Tap **"Sign Up"**
5. Auto-login and redirect to Home

#### Sign In Flow

1. Enter registered email
2. Enter password
3. Tap **"Sign In"**
4. Access the app

### Browsing Menu

1. **Home Screen** displays all menu items
2. Use **Category Filter** to filter by type:
   - All
   - Burgers
   - Pizza
   - Salads
   - Drinks
   - Sides
3. Tap on any item to view details

### Searching for Food

1. Navigate to **Search Tab**
2. Type food name in search bar
3. Results update in real-time
4. Combine with category filters

### Adding to Cart

1. Select a menu item
2. Choose customizations (if available):
   - Toppings
   - Extras
   - Size modifications
3. Tap **"Add to Cart"**
4. Item appears in cart with quantity 1

### Managing Cart

1. Navigate to **Cart Tab**
2. View all cart items with:
   - Price per item
   - Selected customizations
   - Quantity
   - Total price
3. **Increase/Decrease** quantity using +/- buttons
4. **Remove** items using trash icon
5. View **Total Price** at bottom

### User Profile

1. Navigate to **Profile Tab**
2. View:
   - User avatar
   - Name
   - Email
   - Account information
3. Tap **Logout** to sign out

---

## 🧪 API Reference

### Appwrite Functions

#### Authentication

```typescript
// Create new user account
createUser({ email, password, name }: CreateUserParams): Promise<Document>

// Sign in existing user
signIn({ email, password }: SignInParams): Promise<Session>

// Get current authenticated user
getCurrentUser(): Promise<Document>
```

#### Menu Operations

```typescript
// Get menu items with filters
getMenu({ category, query }: GetMenuParams): Promise<Document[]>

// Get all categories
getCategories(): Promise<Document[]>
```

### Zustand Store - Cart

```typescript
// Cart Store Actions
addItem(item: Omit<CartItemType, "quantity">): void
removeItem(id: string, customizations: CartCustomization[]): void
increaseQty(id: string, customizations: CartCustomization[]): void
decreaseQty(id: string, customizations: CartCustomization[]): void
clearCart(): void
getTotalItems(): number
getTotalPrice(): number
```

### Type Definitions

```typescript
interface MenuItem {
  name: string;
  price: number;
  image_url: string;
  description: string;
  calories: number;
  protein: number;
  rating: number;
  type: string;
}

interface CartItemType {
  id: string;
  name: string;
  price: number;
  image_url: string;
  quantity: number;
  customizations?: CartCustomization[];
}
```

---

## 🎨 Customization

### Theming

Modify global styles in `app/globals.css`:

```css
:root {
  --primary: #ff6347;
  --secondary: #ffa500;
  --background: #ffffff;
  --text: #000000;
}
```

### Adding New Components

1. Create component in `components/` directory
2. Use TypeScript for type safety
3. Style with NativeWind classes
4. Export from component file

Example:

```typescript
// components/MyComponent.tsx
import { View, Text } from "react-native";

interface MyComponentProps {
  title: string;
}

export default function MyComponent({ title }: MyComponentProps) {
  return (
    <View className="p-4 bg-white rounded-lg">
      <Text className="text-xl font-bold">{title}</Text>
    </View>
  );
}
```

---

## 🧪 Testing

### Running Tests

```bash
# Run all tests
npm test

# Run with coverage
npm run test:coverage

# Run in watch mode
npm run test:watch
```

### Linting

```bash
# Check for linting errors
npm run lint

# Auto-fix linting issues
npm run lint:fix
```

---

## 📱 Building for Production

### Android (APK/AAB)

```bash
# Build APK
eas build -p android --profile preview

# Build AAB for Play Store
eas build -p android --profile production
```

### iOS (IPA)

```bash
# Build for TestFlight/App Store
eas build -p ios --profile production
```

### Web

```bash
# Build web version
npx expo export:web

# Output will be in web-build/
```

---

## 🐛 Troubleshooting

### Common Issues

#### Issue: "Expo Go app not connecting"

**Solution:**

- Ensure phone and computer are on same WiFi network
- Disable firewall temporarily
- Try `expo start --tunnel`

#### Issue: "Appwrite 401 Unauthorized"

**Solution:**

- Verify `.env` configuration
- Check Appwrite collection permissions (Any role should have Read, Create, Update)
- Enable Email/Password auth in Appwrite console

#### Issue: "Module not found" errors

**Solution:**

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npx expo start --clear
```

#### Issue: "Images not loading"

**Solution:**

- Check Appwrite Storage bucket permissions
- Verify image URLs are valid
- Check Storage bucket ID in `.env`

### Getting Help

- 📚 [Expo Documentation](https://docs.expo.dev/)
- 🔧 [Appwrite Documentation](https://appwrite.io/docs)
- 💬 [React Native Community](https://reactnative.dev/community/overview)

---

## 🤝 Contributing

We welcome contributions! Please follow these guidelines:

### Development Workflow

1. **Fork** the repository
2. **Create** a feature branch
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Commit** your changes
   ```bash
   git commit -m 'Add amazing feature'
   ```
4. **Push** to your branch
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Open** a Pull Request

### Code Standards

- ✅ Follow TypeScript best practices
- ✅ Use functional components with hooks
- ✅ Write meaningful commit messages
- ✅ Add comments for complex logic
- ✅ Ensure all tests pass
- ✅ Follow existing code style

### Commit Message Convention

```
type(scope): subject

body (optional)

footer (optional)
```

**Types:**

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting)
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Maintenance tasks

**Example:**

```
feat(cart): add customization support for menu items

- Implemented customization selection UI
- Updated cart store to handle customizations
- Added price calculation for extras
```

---

## 📄 License

This project is **private** and proprietary. All rights reserved.

```
Copyright (c) 2024 Fast Food Ordering App

This software and associated documentation files are private and confidential.
Unauthorized copying, distribution, or use is strictly prohibited.
```

---

## 🙏 Acknowledgments

- **Expo Team** - For the amazing React Native development platform
- **Appwrite** - For providing excellent backend services
- **React Native Community** - For continuous support and contributions
- **TailwindCSS** - For the utility-first CSS framework
- **Zustand** - For simple and efficient state management

---

## 📞 Contact & Support

For questions or support, please contact:

- **Email**: support@fastfoodapp.com
- **Website**: https://fastfoodapp.com
- **Documentation**: https://docs.fastfoodapp.com

---

## 🗺 Roadmap

### Version 2.0 (Planned)

- [ ] 💳 Payment Integration (Stripe/PayPal)
- [ ] 📍 Location-based restaurant selection
- [ ] 🚚 Order tracking with real-time updates
- [ ] ⭐ Reviews and ratings system
- [ ] 🎁 Loyalty rewards program
- [ ] 📱 Push notifications
- [ ] 🌙 Dark mode support
- [ ] 🌐 Multi-language support
- [ ] 📊 Order history and analytics
- [ ] 🤖 AI-powered recommendations

---

<div align="center">

### Made with ❤️ using React Native & Appwrite

**[⬆ Back to Top](#-fast-food-ordering-application)**

</div>
