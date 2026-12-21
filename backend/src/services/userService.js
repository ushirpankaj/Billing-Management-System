const db = require('../models')
const { apiError } = require('../utils/response')
const bcrypt = require('bcrypt')

exports.getAll = async () => {
    return await db.User.findAll()
}

exports.getById = async (id) => {
    const user = await db.User.findByPk(id)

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
            password_hash: await bcrypt.hash(data.password, 12),
            phone: data.phone,
            updated_at: new Date(),
        },
        { where: { id: id } },
    )

    if (!updated) {
        throw apiError(404, 'User not found')
    }

    return updated
}

exports.delete = async (id) => {
    const user = await this.getById(id)

    if (user.role === 'superadmin') {
        throw apiError(403, 'Superadmin users cannot be deleted')
    }

    const deleted = await db.User.destroy({
        where: { id },
    })

    if (!deleted) {
        throw apiError(404, 'User not found')
    }

    return deleted
}
