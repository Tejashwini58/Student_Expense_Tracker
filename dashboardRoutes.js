const express = require('express')
const Expense = require('../models/Expense')
const Budget = require('../models/Budget')
const auth = require('../middleware/authMiddleware')
const router = express.Router()
router.use(auth)

router.get('/summary', async (req, res) => {
  try {
    const now = new Date()
    const month = Number(req.query.month || now.getMonth() + 1)
    const year = Number(req.query.year || now.getFullYear())
    if (!Number.isInteger(month) || month < 1 || month > 12 || !Number.isInteger(year)) return res.status(400).json({ message: 'Invalid month or year' })
    const start = new Date(Date.UTC(year, month - 1, 1))
    const end = new Date(Date.UTC(year, month, 1))
    const [budget, expenses, categoryBreakdown] = await Promise.all([
      Budget.findOne({ user: req.user._id, month, year }),
      Expense.find({ user: req.user._id, date: { $gte: start, $lt: end } }).sort({ date: -1, createdAt: -1 }),
      Expense.aggregate([
        { $match: { user: req.user._id, date: { $gte: start, $lt: end } } },
        { $group: { _id: '$category', total: { $sum: '$amount' } } },
        { $project: { _id: 0, category: '$_id', total: 1 } },
        { $sort: { total: -1 } }
      ])
    ])
    const totalExpenses = expenses.reduce((sum, item) => sum + item.amount, 0)
    const totalBudget = budget ? budget.amount : 0
    return res.json({ month, year, totalBudget, totalExpenses, remainingBalance: totalBudget - totalExpenses, categoryBreakdown, recentExpenses: expenses.slice(0, 5) })
  } catch (error) { return res.status(500).json({ message: 'Unable to load dashboard', error: error.message }) }
})
module.exports = router
