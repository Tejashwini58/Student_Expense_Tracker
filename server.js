require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const session = require('express-session')
const passport = require('passport')
const MongoStore = require('connect-mongo')

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors({ origin: 'http://localhost:5173', credentials: true }))
app.use(express.json())
app.use(session({
  name: 'connect.sid',
  secret: process.env.SESSION_SECRET || 'development_only_change_this_secret',
  resave: false,
  saveUninitialized: false,
  store: process.env.MONGO_URI ? MongoStore.create({ mongoUrl: process.env.MONGO_URI }) : undefined,
  cookie: { httpOnly: true, sameSite: 'lax', secure: false, maxAge: 24 * 60 * 60 * 1000 }
}))
app.use(passport.initialize())
app.use(passport.session())
require('./config/passport')(passport)

app.get('/', (req, res) => res.send('ExpenseTrack API is running'))
app.use('/api/auth', require('./routes/authRoutes'))
app.use('/api/expenses', require('./routes/expenseRoutes'))
app.use('/api/budgets', require('./routes/budgetRoutes'))
app.use('/api/dashboard', require('./routes/dashboardRoutes'))

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB Connected Successfully!')
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
  })
  .catch(error => { console.error('MongoDB connection failed:', error.message); process.exit(1) })
