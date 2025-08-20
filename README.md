# Trading API

This project uses Docker Compose to set up a MySQL database and Node.js application. Trading API is a REST API developed for stock trading operations.

## 🚀 Features

- **RESTful API**: Full CRUD operations for stock trading
- **MySQL Database**: Reliable and performant data storage
- **Prisma ORM**: Type-safe database operations
- **Swagger Documentation**: Automatic API documentation
- **Docker Containerization**: Easy deployment and development environment
- **Transaction Management**: Secure buy/sell operations

## 📋 Requirements

- Docker (v20.10+)
- Docker Compose (v2.0+)
- Git

## 🛠️ Installation and Setup

### 1. Clone the Project
```bash
git clone <repository-url>
cd eva
```

### 2. Start Services with Docker Compose
```bash
# Start all services in background
docker-compose up -d

# Or to see logs
docker-compose up
```

### 3. Database Setup
```bash
# Run migrations
docker-compose exec app npx prisma migrate deploy

# Load seed data (optional)
docker-compose exec app npx prisma db seed
```

### 4. Test the Application
- **API**: http://localhost:3000/api
- **Swagger Docs**: http://localhost:3000/api-docs

## 🏗️ Project Structure

```
eva/
├── docker-compose.yml          # Docker services configuration
├── README.md                   # This file
├── src/
│   ├── Dockerfile             # Docker image for Node.js application
│   ├── .dockerignore          # Docker build ignore file
│   ├── package.json           # Node.js dependencies
│   ├── index.js               # Application entry point
│   ├── app.js                 # Express application
│   ├── prismaClient.js        # Prisma client configuration
│   ├── controllers/
│   │   └── tradingController.js # API controllers
│   ├── routes/
│   │   └── tradingRoutes.js   # API routes
│   ├── prisma/
│   │   ├── schema.prisma      # Database schema
│   │   ├── migrations/        # Database migrations
│   │   └── seed.js            # Seed data
│   └── scripts/
│       └── init-db.sh         # Database initialization script
└── docs/
    ├── trading-api.yml        # Swagger API definitions
    └── Assignment.postman_collection.json # Postman collection
```

## 🗄️ Database Schema

### Tables:
- **Share**: Stock information (symbol, quantity, price)
- **UserPortfolio**: User portfolio (userId, shareSymbol, quantity)
- **Transaction**: Transaction history (userId, shareSymbol, type, quantity, price, createdAt)

## 🔧 Services

### MySQL Database
- **Port**: 3306
- **Database**: `eva_trading`
- **User**: `eva_user`
- **Password**: `eva_password`
- **Root Password**: `rootpassword`

### Node.js Application
- **Port**: 3000
- **Environment**: Development
- **Framework**: Express.js
- **ORM**: Prisma

## 📚 API Endpoints

The API has the following endpoints:

- `POST /api/buy`: Endpoint to buy shares.
- `POST /api/sell`: Endpoint to sell shares.


## 🛠️ Useful Commands

### Docker Compose Commands
```bash
# Start services
docker-compose up -d

# Stop services
docker-compose down

# Restart services
docker-compose restart

# View logs
docker-compose logs -f

# View specific service logs
docker-compose logs -f app
docker-compose logs -f mysql

# Clean up services and volumes
docker-compose down -v
```

### Database Commands
```bash
# Connect to database
docker-compose exec mysql mysql -u eva_user -p eva_trading

# Run migrations
docker-compose exec app npx prisma migrate deploy

# Reset migrations
docker-compose exec app npx prisma migrate reset

# Load seed data
docker-compose exec app npx prisma db seed

# Run Prisma Studio
docker-compose exec app npx prisma studio

# Update database schema
docker-compose exec app npx prisma db push
```

### Development Commands
```bash
# Connect to container
docker-compose exec app sh

# Install dependencies
docker-compose exec app npm install

# Run tests
docker-compose exec app npm test
```

## 🔗 Database Connection

### Internal Application Connection
```
DATABASE_URL=mysql://eva_user:eva_password@mysql:3306/eva_trading
```

### External Connection (from Host)
```
DATABASE_URL=mysql://eva_user:eva_password@localhost:3306/eva_trading
```

## 🐛 Troubleshooting

### Common Issues and Solutions

1. **MySQL Connection Error**
   ```bash
   # Wait for MySQL to fully start
   docker-compose logs mysql
   
   # Test connection manually
   docker-compose exec mysql mysql -u eva_user -p
   ```

2. **Port Conflict**
   ```bash
   # Check used ports
   lsof -i :3000
   lsof -i :3306
   
   # Change port mapping in Docker Compose
   # Edit ports section in docker-compose.yml
   ```

3. **Migration Error**
   ```bash
   # Reset migrations
   docker-compose exec app npx prisma migrate reset
   
   # Or run migrations manually
   docker-compose exec app npx prisma migrate deploy
   ```

4. **Node.js Application Error**
   ```bash
   # Check logs
   docker-compose logs app
   
   # Restart container
   docker-compose restart app
   ```

5. **Docker Volume Issues**
   ```bash
   # Clean up volumes
   docker-compose down -v
   docker volume prune
   ```

