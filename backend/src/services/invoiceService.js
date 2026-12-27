const db = require('../models')

exports.getAll = async () => {
    return await db.Invoice.findAll({
        order: [['updated_at', 'DESC']],
    })
}
