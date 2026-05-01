# Elimeo Gifts Manager - Mobile App

A mobile-first offline-capable business management app for small gifting businesses in Nepal.

## Features

✅ **Offline-First Architecture**
- Works completely offline with SQLite local database
- Automatic cloud sync when online
- No internet required to take orders

✅ **Admin Features**
- Secure login with ID & Password
- Create employee login credentials
- Product & stock management
- Customer management
- Sales dashboard with analytics
- Low stock alerts
- Dark mode toggle
- Customizable logo

✅ **Employee Features**
- Login with unique ID & password
- Create orders (sales entry)
- View today's sales (count only, no amounts)
- View stock levels (read-only)
- Cannot access stock management or total sales

✅ **Business Features**
- Auto stock deduction on orders
- Customer spending & order tracking
- Order ID generation
- Printable order labels
- Sales reports (CSV/Excel export)
- Multi-device sync for admin

## Tech Stack

- **React Native** with Expo
- **SQLite** for offline storage
- **Zustand** for state management
- **TypeScript** for type safety
- **Tailwind CSS** for styling

## Project Structure

```
elimeo-mobile/
├── app/                    # Expo Router pages
│   ├── (auth)/            # Authentication screens
│   └── (app)/             # Main app screens
├── src/
│   ├── db/                # SQLite database setup
│   ├── stores/            # Zustand stores
│   ├── utils/             # Helper functions
│   └── components/        # Reusable components
├── app.json               # Expo configuration
├── eas.json              # EAS Build configuration
└── package.json          # Dependencies
```

## Setup Instructions

### Prerequisites

- Node.js 16+
- npm or yarn
- Expo CLI: `npm install -g expo-cli`
- EAS CLI: `npm install -g eas-cli`

### Installation

1. Clone the repository
```bash
cd /home/ubuntu/elimeo-mobile
```

2. Install dependencies
```bash
npm install --legacy-peer-deps
```

3. Start the development server
```bash
npm start
```

4. Run on Android (requires Android SDK)
```bash
npm run android
```

5. Run on iOS (macOS only)
```bash
npm run ios
```

## Building APK

### Option 1: Cloud Build (Recommended)

```bash
# Requires Expo account
eas build --platform android
```

### Option 2: Local Build

Requires Android SDK and JDK installed:

```bash
eas build --platform android --local
```

### Option 3: Development APK

```bash
expo build:android
```

## Database Schema

The app uses SQLite with the following tables:

- **users** - Admin users
- **employees** - Employee accounts with login credentials
- **products** - Product catalog with stock
- **customers** - Customer information
- **orders** - Sales orders
- **settings** - App settings (logo, dark mode, etc.)

## Offline Sync

When the app goes online, it automatically syncs:
- New orders created offline
- Product updates
- Customer information
- Settings changes

All data is stored locally first, then synced to the backend when connectivity is available.

## Login Credentials

### Admin Login
- Admin ID: Any unique ID (e.g., "admin123")
- Password: Any password
- First login creates the admin account

### Employee Login
- Employee ID: Created by admin in settings
- Password: Set by admin
- Employees can only see their own sales

## Features Roadmap

- [ ] Advanced PDF export
- [ ] Backup & restore data
- [ ] Real-time notifications
- [ ] Advanced analytics
- [ ] Inventory forecasting
- [ ] Multi-language support

## Support

For issues or feature requests, please contact the development team.

## License

Proprietary - Elimeo Gifts Manager

---

**Made with love, just for you ❤️**
