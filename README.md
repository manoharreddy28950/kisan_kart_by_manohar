# Kisan Kart

A modern e-commerce platform for fresh farm products, connecting local farmers directly with consumers.

## 🌾 Features

- **User Authentication** - Secure signup and login system
- **Farmer Dashboard** - Upload, manage, and edit products
- **Buyer Dashboard** - Browse, search, and purchase products
- **Real-time Updates** - Live product availability and pricing
- **Responsive Design** - Works on all devices
- **Firebase Integration** - Secure backend with real-time database

## 🚀 Tech Stack

- **Frontend**: React 19, Vite, Tailwind CSS
- **Backend**: Firebase (Authentication, Firestore, Storage)
- **State Management**: React Context API
- **UI Components**: Custom components with modern design
- **Deployment**: Netlify ready

## 📱 Screenshots

- **Homepage** - Beautiful landing page with hero section
- **Products** - Grid layout with search and filtering
- **Farmer Dashboard** - Product management interface
- **Buyer Dashboard** - Shopping experience

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/manoharreddy28950/kisan_kart.git
   cd kisan_kart
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Firebase**
   - Create a Firebase project
   - Add your Firebase config to `src/ConfigFire/Config.jsx`
   - Set up Firestore database

4. **Run development server**
   ```bash
   npm run dev
   ```

## 🌐 Live Demo

Visit: [Your Netlify URL will be here]

## 📋 Environment Variables

Create a `.env` file with your Firebase configuration:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

## 🚀 Deployment

### Netlify
1. Build the project: `npm run build`
2. Deploy the `dist` folder to Netlify
3. Configure environment variables in Netlify dashboard

## 👥 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🤝 Support

For support, email [your-email] or create an issue in this repository.

---

**Built with ❤️ for the farming community**
