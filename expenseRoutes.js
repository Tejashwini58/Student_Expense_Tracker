const express = require('express')
const Expense = require('../models/Expense')
const auth = require('../middleware/authMiddleware')
const router = express.Router()
router.use(auth)

router.post('/add', async (req, res) => {
  try {
    const { title, amount, category, date, description } = req.body
    if (!title || !category || !Number.isFinite(Number(amount)) || Number(amount) <= 0) return res.status(400).json({ message: 'Enter a title, category and valid amount' })
    const expense = await Expense.create({ user: req.user._id, title, amount: Number(amount), category, date: date || Date.now(), description })
    return res.status(201).json({ message: 'Expense added successfully', expense })
  } catch (error) { return res.status(500).json({ message: 'Unable to add expense', error: error.message }) }
})

router.get('/', async (req, res) => {
  try { return res.json(await Expense.find({ user: req.user._id }).sort({ date: -1, createdAt: -1 })) }
  catch (error) { return res.status(500).json({ message: 'Unable to fetch expenses', error: error.message }) }
})

router.put('/:id', async (req, res) => {
  try {
    const updated = await Expense.findOneAndUpdate({ _id: req.params.id, user: req.user._id }, req.body, { new: true, runValidators: true })
    if (!updated) return res.status(404).json({ message: 'Expense not found' })
    return res.json({ message: 'Expense updated successfully', expense: updated })
  } catch (error) { return res.status(500).json({ message: 'Unable to update expense', error: error.message }) }
})

router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Expense.findOneAndDelete({ _id: req.params.id, user: req.user._id })
    if (!deleted) return res.status(404).json({ message: 'Expense not found' })
    return res.json({ message: 'Expense deleted successfully' })
  } catch (error) { return res.status(500).json({ message: 'Unable to delete expense', error: error.message }) }
})
module.exports = router
