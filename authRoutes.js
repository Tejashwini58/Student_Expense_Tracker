const express = require('express')
const bcrypt = require('bcrypt')
const passport = require('passport')
const User = require('../models/User')
const router = express.Router()

router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body
    if (!name || !email || !password) return res.status(400).json({ message: 'Name, email and password are required' })
    if (password.length < 6) return res.status(400).json({ message: 'Password must contain at least 6 characters' })
    const normalizedEmail = email.toLowerCase().trim()
    if (await User.findOne({ email: normalizedEmail })) return res.status(400).json({ message: 'Email already registered' })
    const newUser = new User({ name, email: normalizedEmail, password: await bcrypt.hash(password, 10), role: 'user' })
    await newUser.save()
    return res.status(201).json({ message: 'Registration successful' })
  } catch (error) { return res.status(500).json({ message: 'Registration failed', error: error.message }) }
})

router.post('/login', (req, res, next) => {
  passport.authenticate('local', (err, user, info) => {
    if (err) return next(err)
    if (!user) return res.status(401).json({ message: info?.message || 'Invalid email or password' })
    req.logIn(user, error => {
      if (error) return next(error)
      return res.json({ message: 'Login successful', user: { name: user.name, email: user.email, role: user.role } })
    })
  })(req, res, next)
})

router.post('/logout', (req, res, next) => {
  req.logout(error => {
    if (error) return next(error)
    if (!req.session) return res.json({ message: 'Logout successful' })
    req.session.destroy(error2 => {
      if (error2) return next(error2)
      res.clearCookie('connect.sid')
      return res.json({ message: 'Logout successful' })
    })
  })
})

router.get('/profile', (req, res) => {
  if (!req.isAuthenticated()) return res.status(401).json({ message: 'Please login first' })
  return res.json({ user: { name: req.user.name, email: req.user.email, role: req.user.role } })
})

module.exports = router
