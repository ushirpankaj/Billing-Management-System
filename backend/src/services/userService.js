const db = require('../models')

exports.getAll = async () => {
    return db.User.findAll()
}

exports.getById = (id) => {
    return db.User.findByPk(id)
}

exports.update = (data) => {}

exports.delete = (id) => {}
