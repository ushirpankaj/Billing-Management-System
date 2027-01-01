const db = require('../models')
const { apiError } = require('../utils/response')

exports.create = async (data) => {
    const product = await db.Product.create(data)
    return product
}

exports.getAll = async () => {
    return db.Product.findAll({
        attributes: ['id', 'name'],
    })
}

exports.getAllWithPagination = async (page, limit) => {
    const offset = (page - 1) * limit

    return await db.Product.findAndCountAll({
        include: [
            {
                model: db.Category,
                as: 'category',
                attributes: ['name'],
            },
        ],
        order: [['updated_at', 'DESC']],
        offset: offset,
        limit: limit,
    })
}

exports.getById = async (id) => {
    const product = await db.Product.findByPk(id)

    if (!product) {
        throw apiError(404, 'Product not found')
    }

    return product
}

exports.update = async (id, data) => {
    const product = this.getById(id)

    const [updated] = await db.Product.update(
        {
            ...data,
            updated_at: new Date(),
        },
        { where: { id } },
    )

    if (!updated) {
        throw apiError(404, 'Product not found')
    }

    return updated
}

exports.delete = async (id) => {
    const product = await this.getById(id)

    const deleted = await db.Product.destroy({ where: { id } })

    if (!deleted) {
        throw apiError(404, 'Product not found')
    }

    return deleted
}
