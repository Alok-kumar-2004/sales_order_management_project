# Sales & Order Management ERP

A comprehensive Sales & Order Management ERP module built with the MERN stack (MongoDB, Express.js, React, Node.js).

## Features

### Authentication
- Simple JWT-based authentication system
- Single-user login (no role-based access)
- Secure password hashing with bcrypt

### Dashboard
- Sales summary with key metrics
- Interactive charts showing sales trends
- Low stock alerts
- Order status overview

### Customer Management
- Complete CRUD operations for customers
- Customer information including contact details and address
- Customer order history tracking
- Search and pagination

### Product Management
- Product catalog with full CRUD operations
- Inventory tracking with automatic stock updates
- Low stock alerts and notifications
- Product categorization and SKU management

### Order Management
- Create orders with multiple products
- Order status workflow: Pending → Approved → Shipped → Delivered
- Automatic inventory reduction when orders are placed
- Order tracking and status updates

### Reports & Analytics
- Sales reports (daily, weekly, monthly)
- Best-selling products analysis
- Customer analytics and top customers
- Inventory alerts and low stock reports
- Export functionality (PDF/Excel - coming soon)

## Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **express-validator** - Input validation
- **moment** - Date manipulation

### Frontend
- **React** - UI library
- **React Router** - Client-side routing
- **TailwindCSS** - Styling framework
- **Recharts** - Chart library
- **Axios** - HTTP client
- **React Hot Toast** - Notifications
- **Lucide React** - Icons

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/sales_order_erp
JWT_SECRET=your_jwt_secret_key_here_change_in_production
```

4. Start the backend server:
```bash
npm run dev
```

The backend API will be available at `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will be available at `http://localhost:3000`

### Quick Start (Both Backend and Frontend)

From the root directory:

1. Install all dependencies:
```bash
npm run install-all
```

2. Start both backend and frontend:
```bash
npm run dev
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Customers
- `GET /api/customers` - Get all customers (with pagination and search)
- `GET /api/customers/:id` - Get single customer
- `POST /api/customers` - Create customer
- `PUT /api/customers/:id` - Update customer
- `DELETE /api/customers/:id` - Delete customer
- `GET /api/customers/:id/orders` - Get customer order history

### Products
- `GET /api/products` - Get all products (with pagination, search, and filters)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product
- `PATCH /api/products/:id/stock` - Update product stock
- `GET /api/products/alerts/low-stock` - Get low stock products

### Orders
- `GET /api/orders` - Get all orders (with pagination, search, and status filter)
- `GET /api/orders/:id` - Get single order
- `POST /api/orders` - Create order
- `PATCH /api/orders/:id/status` - Update order status
- `DELETE /api/orders/:id` - Delete order

### Reports
- `GET /api/reports/sales-summary` - Get sales summary
- `GET /api/reports/sales-trends` - Get sales trends
- `GET /api/reports/best-selling` - Get best selling products
- `GET /api/reports/customer-analytics` - Get customer analytics
- `GET /api/reports/inventory-alerts` - Get inventory alerts

## Features Overview

### Dashboard
- Real-time sales metrics
- Interactive charts for sales trends
- Low stock alerts
- Order status distribution

### Customer Management
- Add, edit, delete customers
- Customer contact information
- Address management
- Order history per customer

### Product Management
- Product catalog management
- Inventory tracking
- Low stock alerts
- Product categorization

### Order Management
- Create orders with multiple products
- Order status workflow
- Automatic inventory updates
- Order tracking

### Reports & Analytics
- Sales performance metrics
- Best-selling products
- Customer analytics
- Inventory reports

## Database Schema

### User
- username, email, password
- JWT authentication

### Customer
- name, email, phone
- address (street, city, state, zipCode, country)

### Product
- name, description, price, stock
- category, sku, lowStockThreshold

### Order
- orderNumber, customer, items, totalAmount
- status, orderDate, shippingAddress, notes

## Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Input validation and sanitization
- CORS configuration
- Error handling middleware

## Development

### Project Structure
```
sales-order-management-erp/
├── backend/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── App.js
│   └── package.json
└── package.json
```

### Contributing
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue in the repository.
