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

---

## 📁 Folder Structure

```
CipherSQLStudio/
├── client/                    # React frontend
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   │   ├── Navbar.jsx/scss
│   │   │   ├── AssignmentCard.jsx/scss
│   │   │   ├── SqlEditor.jsx/scss
│   │   │   ├── ResultsPanel.jsx/scss
│   │   │   ├── SchemaViewer.jsx/scss
│   │   │   └── HintPanel.jsx/scss
│   │   ├── pages/             # Route pages
│   │   │   ├── HomePage.jsx/scss
│   │   │   └── AttemptPage.jsx/scss
│   │   ├── services/          # API service layer
│   │   │   └── api.js
│   │   ├── styles/            # SCSS design system
│   │   │   ├── _variables.scss
│   │   │   ├── _mixins.scss
│   │   │   ├── _globals.scss
│   │   │   └── main.scss
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── .env.example
├── server/                    # Express backend
│   ├── config/
│   │   └── db.js              # MongoDB + PostgreSQL connections
│   ├── controllers/
│   │   ├── assignmentController.js
│   │   ├── queryController.js
│   │   └── hintController.js
│   ├── middleware/
│   │   └── rateLimiter.js
│   ├── models/
│   │   ├── Assignment.js
│   │   └── Attempt.js
│   ├── routes/
│   │   ├── assignmentRoutes.js
│   │   ├── queryRoutes.js
│   │   └── hintRoutes.js
│   ├── seed/
│   │   └── seed.js            # Assignment seed data
│   ├── server.js
│   └── .env.example
└── README.md
```

---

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

## 📐 Data-Flow Diagram

### User Executes a Query
```
┌──────────┐     ┌───────────┐     ┌─────────────┐     ┌────────────┐
│  User    │     │  React    │     │  Express    │     │ PostgreSQL │
│  clicks  │────▶│  Frontend │────▶│  Backend    │────▶│  Sandbox   │
│  "Run"   │     │           │     │             │     │            │
└──────────┘     └───────────┘     └─────────────┘     └────────────┘
                       │                  │                   │
                       │          1. POST /api/query/execute  │
                       │          2. Validate query            │
                       │          3. Check for disallowed      │
                       │             operations                │
                       │          4. Set read-only tx           │
                       │          5. Execute query ────────────▶│
                       │          6. Receive results ◀──────────│
                       │          7. Log attempt ──▶ MongoDB    │
                       │          8. Return JSON               │
                  ◀────│◀─────────────────│                    │
                  9. Parse response       │                    │
                  10. Update Results      │                    │
                      Panel state         │                    │
                  11. Render table        │                    │
```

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
