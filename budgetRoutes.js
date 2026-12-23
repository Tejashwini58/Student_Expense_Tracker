const express = require('express')
const Budget = require('../models/Budget')
const auth = require('../middleware/authMiddleware')
const router = express.Router()
router.use(auth)

router.post('/set', async (req, res) => {
  try {
    const amount = Number(req.body.amount), month = Number(req.body.month), year = Number(req.body.year)
    if (!Number.isFinite(amount) || amount <= 0 || !Number.isInteger(month) || month < 1 || month > 12 || !Number.isInteger(year)) return res.status(400).json({ message: 'Enter a valid amount, month and year' })
    const budget = await Budget.findOneAndUpdate(
      { user: req.user._id, month, year },
      { $set: { amount }, $setOnInsert: { user: req.user._id, month, year } },
      { new: true, upsert: true, runValidators: true }
    )
    return res.json({ message: 'Budget saved successfully', budget })
  } catch (error) { return res.status(500).json({ message: 'Unable to save budget', error: error.message }) }
})

router.get('/:month/:year', async (req, res) => {
  try {
    const month = Number(req.params.month), year = Number(req.params.year)
    if (!Number.isInteger(month) || month < 1 || month > 12 || !Number.isInteger(year)) return res.status(400).json({ message: 'Invalid month or year' })
    const budget = await Budget.findOne({ user: req.user._id, month, year })
    return res.json(budget || null)
  } catch (error) { return res.status(500).json({ message: 'Unable to fetch budget', error: error.message }) }
})
module.exports = router
