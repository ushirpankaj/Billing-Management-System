const db = require('../models')
const { apiError } = require('../utils/response')

exports.create = async (data) => {
    const category = await db.Category.create(data)
    return category
}

exports.getAll = async () => {
    return await db.Category.findAll({
        attributes: ['id', 'name'],
    })
}

exports.getAllWithPagination = async (page, limit) => {
    const offset = (page - 1) * limit

    return await db.Category.findAndCountAll({
        order: [['updated_at', 'DESC']],
        offset: offset,
        limit: limit,
    })
}

exports.getById = async (id) => {
    const category = await db.Category.findByPk(id)

    if (!category) {
        throw apiError(404, 'Category not found')
    }

    return category
}

exports.update = async (id, data) => {
    const category = await this.getById(id)

    const [updated] = await db.Category.update(
        {
            ...data,
            updated_at: new Date(),
        },
        { where: { id } },
    )

    return updated
}

exports.delete = async (id) => {
    const category = await this.getById(id)

    const deleted = await db.Category.destroy({ where: { id } })

    if (!deleted) {
        throw apiError(404, 'Category not found')
    }

    return deleted
}
