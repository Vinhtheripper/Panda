# Panda Store - Midterm E-commerce Project

## 1) Mô tả project
Panda Store là project monorepo gồm:
- `backend`: Node.js + Express + MongoDB (Mongoose), JWT auth, role-based access (`customer`, `employee`), CRUD đầy đủ, cart/checkout, revenue statistics, VIP customers.
- `frontend`: Angular (module-based), routing, guards, interceptor, HttpClient services, gọi API backend thật.

## 2) Công nghệ sử dụng
- Frontend: Angular 17, TypeScript, RxJS
- Backend: Node.js, Express, Mongoose, JWT, bcryptjs
- Database: MongoDB
- API Test: Postman

## 3) Cấu trúc thư mục
```text
panda-store/
  backend/
    src/
      config/
      models/
      controllers/
      services/
      routes/
      middlewares/
      utils/
      seeds/
      app.js
      server.js
    .env.example
    package.json
  frontend/
    src/
      app/
        core/
          config/
          guards/
          interceptors/
          models/
          services/
          layout/main-layout/
        shared/
        features/
          student-info/
          shopping/
          cart/
          revenue-statistics/
          vip-customers/
          auth/
        app-routing.module.ts
        app.module.ts
        app.component.ts
      environments/
    angular.json
    package.json
  README.md
```

## 4) Thiết kế dữ liệu (MongoDB)
### Category
- `name`, `description`, `isActive`

### Product
- `name`, `model`, `madeBy`, `price`, `stock`, `imageUrl`, `description`, `categoryId`, `isActive`
- Tối ưu query: filter `minPrice`, `maxPrice`, `model`, `madeBy`, `categoryId`, `keyword`; sort theo `price`.

### Employee
- `fullName`, `email`, `password`, `phone`, `avatar`, `role=employee`, `isActive`

### Customer
- `fullName`, `email`, `password`, `phone`, `address`, `avatar`, `totalSpent`, `role=customer`, `isVIP`, `isActive`

### Order
- `customerId`, `status(cart|paid|cancelled)`, `totalAmount`, `createdAt`, `paidAt`
- `status=cart` dùng cho giỏ hàng hiện tại.

### OrderDetail
- `orderId`, `productId`, `productNameSnapshot`, `priceSnapshot`, `quantity`, `subTotal`
- Snapshot giúp giữ lịch sử giá/tên tại thời điểm mua.

## 5) API chính
### Auth
- `POST /api/auth/login`
- `POST /api/auth/register-customer`

### Category CRUD
- `POST /api/categories`
- `GET /api/categories`
- `GET /api/categories/:id`
- `PUT /api/categories/:id`
- `DELETE /api/categories/:id`

### Product CRUD + query
- `POST /api/products`
- `GET /api/products`
- `GET /api/products/:id`
- `PUT /api/products/:id`
- `DELETE /api/products/:id`

Product query params:
- `minPrice`, `maxPrice`, `model`, `madeBy`, `sort=price_asc|price_desc`, `categoryId`, `keyword`

### Employee/Customer/Order/OrderDetail CRUD
- `GET/POST/PUT/DELETE` theo route:
  - `/api/employees`
  - `/api/customers`
  - `/api/orders`
  - `/api/order-details`

### Cart (customer)
- `GET /api/cart/current`
- `POST /api/cart/add`
- `PUT /api/cart/item/:itemId`
- `DELETE /api/cart/item/:itemId`
- `POST /api/cart/checkout`

### Statistics (employee)
- `GET /api/stats/revenue?from=...&to=...&groupBy=category|month|day`

### VIP (employee)
- `GET /api/vip-customers?limit=5`

## 6) Quyền truy cập
- Customer: shopping, cart, checkout
- Employee: revenue statistics, VIP customers, quản trị CRUD nội bộ
- JWT bearer token qua `Authorization: Bearer <token>`

## 7) Seed data
Có sẵn trong `backend/src/seeds/`:
- `categories.seed.json` (>=5)
- `products.seed.json` (>=5)
- `employees.seed.json` (>=5)
- `customers.seed.json` (>=5)
- `orders.seed.json` (>=5)
- `orderDetails.seed.json` (>=5)

Script seed:
- `npm run seed` (trong thư mục `backend`)

## 8) Tài khoản demo
Mật khẩu mặc định: `123456`

Employee:
- `employee1@panda.com`
- `employee2@panda.com`

Customer:
- `customer1@panda.com`
- `customer2@panda.com`

## 9) Cách chạy backend
```bash
cd backend
cp .env.example .env
npm install
npm run seed
npm run dev
```
Backend chạy mặc định: `http://localhost:5000`

## 10) Cách chạy frontend
```bash
cd frontend
npm install
npm start
```
Frontend chạy mặc định: `http://localhost:4200`

## 11) Environment config
### Backend `.env`
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/panda_store
JWT_SECRET=your_super_secret_key
JWT_EXPIRES_IN=1d
BCRYPT_SALT_ROUNDS=10
CLIENT_URL=http://localhost:4200
```

### Frontend `environment.ts`
```ts
export const environment = {
  production: false,
  apiBaseUrl: 'http://localhost:5000/api'
};
```

## 12) Postman gợi ý
### Login
`POST /api/auth/login`
```json
{
  "email": "customer1@panda.com",
  "password": "123456"
}
```

### Add to cart
`POST /api/cart/add`
```json
{
  "productId": "<product_id>",
  "quantity": 2
}
```

### Checkout
`POST /api/cart/checkout`
```json
{}
```

### Revenue statistics
`GET /api/stats/revenue?from=2026-01-01&to=2026-03-31&groupBy=category`

### VIP customers
`GET /api/vip-customers?limit=5`

## 13) Lưu ý triển khai frontend
- `api.config.ts`: chứa endpoint
- `environment.ts`: chứa `apiBaseUrl`
- Mỗi service quản lý nhóm API riêng
- Component chỉ gọi service, không hard-code URL
- Token tách riêng ở `auth.interceptor.ts`
- Guard:
  - `auth.guard`: phải login để vào cart/checkout
  - `employee.guard`: chỉ employee vào revenue/VIP
