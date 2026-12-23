const LocalStrategy = require('passport-local').Strategy
const bcrypt = require('bcrypt')
const User = require('../models/User')

module.exports = function (passport) {
  passport.use(new LocalStrategy({ usernameField: 'email' }, async (email, password, done) => {
    try {
      const user = await User.findOne({ email: email.toLowerCase() })
      if (!user) return done(null, false, { message: 'Invalid email or password' })
      const validPassword = await bcrypt.compare(password, user.password)
      if (!validPassword) return done(null, false, { message: 'Invalid email or password' })
      return done(null, user)
    } catch (error) { return done(error) }
  }))

  passport.serializeUser((user, done) => done(null, user.id))
  passport.deserializeUser(async (id, done) => {
    try { done(null, await User.findById(id).select('-password')) }
    catch (error) { done(error) }
  })
}
