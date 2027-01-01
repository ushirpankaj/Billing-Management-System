const db = require('../models')
const { apiError } = require('../utils/response')

exports.create = async (data) => {
    const created = await db.Customer.create(data)
    return created
}

exports.getAll = async () => {
    return await db.Customer.findAll({
        attributes: ['id', 'name'],
    })
}

exports.getAllWithPagination = async (page, limit) => {
    const offset = (page - 1) * limit

    return await db.Customer.findAndCountAll({
        order: [['updated_at', 'DESC']],
        offset: offset,
        limit: limit,
    })
}

exports.getById = async (id) => {
    const customer = await db.Customer.findByPk(id)

    if (!customer) {
        throw apiError(404, 'Customer not found')
    }

    return customer
}

exports.update = async (id, data) => {
    const customer = this.getById(id)

    const [updated] = await db.Customer.update(
        {
            ...data,
            updated_at: new Date(),
        },
        { where: { id } },
    )

    if (!updated) {
        throw apiError(404, 'Customer not found')
    }

    return updated
}

exports.delete = async (id) => {
    const customer = await this.getById(id)

    const deleted = await db.Customer.destroy({ where: { id } })

    if (!deleted) {
        throw apiError(404, 'Customer not found')
    }

    return deleted
}
