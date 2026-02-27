# 🔐 CipherSQLStudio

A browser-based SQL learning platform where students can practice SQL queries against pre-configured assignments with real-time execution and intelligent hints.
---

##  Features

### Core Features
- **📋 Assignment Listing** - Browse SQL assignments with difficulty levels and categories
- **✏️ SQL Editor** - Monaco Editor with SQL syntax highlighting, auto-completion, and custom dark theme
- **⚡ Real-time Query Execution** - Execute queries against a PostgreSQL sandbox with instant results
- **💡 AI Hint System** - Get intelligent hints (not solutions) powered by Google Gemini LLM
- **🗄️ Schema Viewer** - View table structures and sample data for each assignment
- **📊 Results Panel** - Formatted result tables with row counts and execution times
- **📱 Responsive Design** - Mobile-first approach with touch-friendly tab navigation

### Security Features
- SQL injection protection (only SELECT queries allowed)
- Statement timeouts (5s max)
- Read-only transactions
- Rate limiting on all endpoints
- Input validation and sanitization

---

## 🛠️ Tech Stack

| Component | Technology |
|-----------|-----------|
| Frontend | React.js (Vite) |
| Styling | Vanilla SCSS (Mobile-first, BEM naming) |
| Code Editor | Monaco Editor |
| Backend | Node.js / Express.js |
| Sandbox DB | PostgreSQL |
| Persistence DB | MongoDB (Atlas) |
| LLM | Google Gemini API |



##  Getting Started


### 1. Clone the Repository
```bash
git clone https://github.com/your-username/CipherSQLStudio.git
cd CipherSQLStudio
```

### 2. Setup the Backend
```bash
cd server
npm install

# Create environment file
cp .env.example .env
# Edit .env with your actual credentials
```

### 3. Setup the Frontend
```bash
cd ../client
npm install

cp .env.example .env
```

### 4. Create PostgreSQL Database
```sql
CREATE DATABASE cipher_sql_sandbox;
```

### 5. Seed the Database
```bash
cd ../server
npm run seed
```
This inserts 5 sample assignments into MongoDB and creates the corresponding tables in PostgreSQL.

### 6. Run the Application
```bash
# Terminal 1 - Backend
cd server
npm run dev

# Terminal 2 - Frontend
cd client
npm run dev
```

The frontend runs at `http://localhost:5173` and the backend at `http://localhost:5000`.

---

## 🔑 Environment Variables

### Server (.env)
| Variable | Description |
|----------|-------------|
| `MONGODB_URI` | MongoDB connection string |
| `POSTGRES_URI` | PostgreSQL connection string |
| `GEMINI_API_KEY` | Google Gemini API key |
| `PORT` | Server port (default: 5000) |
| `CLIENT_URL` | Frontend URL for CORS (default: http://localhost:5173) |

### Client (.env)
| Variable | Description |
|----------|-------------|
| `VITE_API_URL` | Backend API URL (default: http://localhost:5000/api) |

---



## 🎨 SCSS Architecture

The styling follows **mobile-first** responsive design with **BEM naming convention**:

- **Breakpoints**: 320px (mobile) → 641px (tablet) → 1024px (desktop) → 1281px (wide)
- **Variables**: Color tokens, typography scales, spacing system
- **Mixins**: Responsive breakpoints, glassmorphism, buttons, typography, animations
- **Components**: Each component has co-located SCSS

---

## 🤖 LLM Integration

The hint system uses **Google Gemini** with careful prompt engineering:
- LLM provides **hints only**, never complete solutions
- Context includes: question, table schemas, user's current query, and any errors
- Rate-limited to 5 requests per minute
- Responses are concise (2-4 sentences)

---

## 📜 License

MIT License
