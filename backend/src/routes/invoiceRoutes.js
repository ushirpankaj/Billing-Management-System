const express = require('express')

const router = express.Router()
const invoiceController = require('../controllers/invoiceController')

router.post('/', invoiceController.create)
router.get('/', invoiceController.getAll)

module.exports = router
