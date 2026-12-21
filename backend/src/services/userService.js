const db = require('../models')
const { apiError } = require('../utils/response')

exports.getAll = async () => {
    return db.User.findAll()
}

exports.getById = (id) => {
    const user = db.User.findByPk(id)

    if (!user) {
        throw apiError(404, 'User not found')
    }

    return user
}

exports.update = async (id, data) => {
    const user = await this.getById(id)

    const [updated] = await db.User.update(
        {
            name: data.name,
            email: data.email,
            password_hash: await bcrypt.hash(password, 12),
            phone: data.phone,
        },
        { where: { id: id } },
    )

    if (!updated) {
        throw apiError(404, 'User not found')
    }

    return updated
}

exports.delete = async (id) => {
    const deleted = await db.User.destroy({
        where: { id },
    })

    if (!deleted) {
        throw apiError(404, 'User not found')
    }

    return deleted
}
