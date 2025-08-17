# AMRUTAM Doctor Dashboard

A comprehensive healthcare management system built with React.js frontend and Node.js + MongoDB backend, featuring an affiliate referral system for doctors.

## 🚀 Features

### Core Dashboard
- **Main Dashboard**: Overview with key metrics and quick actions
- **Patient Management**: Track patient information and visits
- **Appointment Scheduling**: Manage doctor appointments and schedules
- **Chat System**: Communicate with patients
- **Consultation Records**: Track patient consultations

### Affiliate System
- **Affiliate Dashboard**: Performance metrics and statistics
- **Referral Tool**: Generate product-specific referral links and coupons
- **Earning History**: Track commissions and payments
- **Product Management**: Manage referable products

### User Management
- **Doctor Authentication**: Secure login/registration system
- **Profile Management**: Update doctor information
- **Role-based Access**: Different permissions for different user types

## 🛠️ Tech Stack

### Frontend
- **React.js 18**: Modern React with hooks and functional components
- **React Router**: Client-side routing
- **React Icons**: Beautiful icon library
- **React Hot Toast**: Toast notifications
- **CSS3**: Custom CSS with CSS variables and responsive design

### Backend
- **Node.js**: Server runtime
- **Express.js**: Web framework
- **MongoDB**: NoSQL database
- **Mongoose**: MongoDB object modeling
- **JWT**: JSON Web Token authentication
- **bcryptjs**: Password hashing
- **Express Validator**: Input validation

## 📁 Project Structure

```
doctor-dashboard/
├── client/                 # React frontend
│   ├── public/            # Static files
│   ├── src/               # Source code
│   │   ├── components/    # Reusable components
│   │   ├── contexts/      # React contexts
│   │   ├── pages/         # Page components
│   │   ├── App.js         # Main app component
│   │   └── index.js       # Entry point
│   └── package.json       # Frontend dependencies
├── models/                 # MongoDB schemas
├── routes/                 # API endpoints
├── middleware/             # Custom middleware
├── server.js               # Express server
├── package.json            # Backend dependencies
└── README.md               # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (v5 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd doctor-dashboard
   ```

2. **Install backend dependencies**
   ```bash
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd client
   npm install
   cd ..
   ```

4. **Set up environment variables**
   ```bash
   # Copy the config file
   cp config.env.example config.env
   
   # Edit config.env with your values
   MONGODB_URI=mongodb://localhost:27017/doctor-dashboard
   JWT_SECRET=your_secret_key_here
   NODE_ENV=development
   PORT=5000
   ```

5. **Start MongoDB**
   ```bash
   # Make sure MongoDB is running on your system
   mongod
   ```

6. **Run the development servers**
   ```bash
   # Start both frontend and backend
   npm run dev
   
   # Or run them separately:
   npm run server    # Backend only
   npm run client    # Frontend only
   ```

7. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 📱 Pages & Components

### Main Pages
- **Dashboard** (`/dashboard`): Main overview with statistics
- **Affiliate Dashboard** (`/affiliate`): Referral performance metrics
- **Referral Tool** (`/referral-tool`): Generate referral links
- **Earning History** (`/earning-history`): Track commissions

### Components
- **Header**: Navigation, search, and user profile
- **Sidebar**: Main navigation menu
- **Statistics Cards**: Display key metrics
- **Data Tables**: Show detailed information
- **Forms**: Input and validation components

## 🔐 Authentication

The system uses JWT (JSON Web Tokens) for authentication:

- **Registration**: Doctors can create accounts with required information
- **Login**: Secure authentication with email/password
- **Protected Routes**: API endpoints require valid JWT tokens
- **Token Management**: Automatic token refresh and validation

## 🗄️ Database Schema

### Models
- **Doctor**: Doctor profiles and credentials
- **Product**: Products available for referral
- **Referral**: Patient referrals and tracking
- **Earning**: Commission and payment records

### Key Features
- **Referral Tracking**: Monitor clicks, orders, and revenue
- **Commission Calculation**: Automatic earnings computation
- **Performance Analytics**: Detailed statistics and reports

## 🎨 UI/UX Features

- **Responsive Design**: Works on all device sizes
- **Modern Interface**: Clean, professional healthcare design
- **Interactive Elements**: Hover effects, animations, and transitions
- **Accessibility**: Proper contrast, focus states, and keyboard navigation
- **Toast Notifications**: User feedback for actions

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - Doctor registration
- `POST /api/auth/login` - Doctor login
- `GET /api/auth/me` - Get current user

### Affiliate
- `GET /api/affiliate/dashboard` - Dashboard statistics
- `GET /api/affiliate/referral-tool/:productId` - Referral tool data
- `POST /api/affiliate/create-referral` - Create new referral
- `GET /api/affiliate/earning-history` - Earning history

### Products
- `GET /api/products` - List all products
- `GET /api/products/:id` - Get product details

## 🚀 Deployment

### Production Build
```bash
# Build the React app
cd client
npm run build

# The build folder will be served by the Express server
```

### Environment Variables
Set these in production:
- `NODE_ENV=production`
- `MONGODB_URI` - Your production MongoDB connection string
- `JWT_SECRET` - Strong secret key for JWT signing

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

## 🔮 Future Enhancements

- **Real-time Notifications**: WebSocket integration
- **Advanced Analytics**: Detailed reporting and insights
- **Mobile App**: React Native mobile application
- **Payment Integration**: Stripe/PayPal for commission payouts
- **Multi-language Support**: Internationalization
- **Advanced Search**: Elasticsearch integration
- **File Upload**: Document and image management
- **API Rate Limiting**: Security and performance improvements

---

**Built with ❤️ for the healthcare community**
