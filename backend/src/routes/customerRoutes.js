const express = require('express')

const router = express.Router()
const customerController = require('../controllers/customerController')

router.post('/', customerController.create)
router.get('/', customerController.getAll)
router.get('/:id', customerController.getById)
router.patch('/:id', customerController.update)
router.delete('/:id', customerController.delete)

module.exports = router
