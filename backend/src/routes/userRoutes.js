const express = require('express')

const router = express.Router()
const userController = require('../controllers/userController')

router.get('/getAll', userController.getAll)
router.get('/:id', userController.getById)
router.patch('/:id', userController.update)
router.delete('/:id', userController.delete)

module.exports = router
