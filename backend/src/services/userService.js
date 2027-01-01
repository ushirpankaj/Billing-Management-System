const db = require('../models')
const { apiError } = require('../utils/response')
const bcrypt = require('bcrypt')

exports.create = async (data) => {
    const existingUser = await db.User.findOne({ where: { email: data.email } })

    if (existingUser) {
        throw apiError(409, 'Email is already registered')
    }

    const user = await db.User.create({
        name: data.name,
        password_hash: await bcrypt.hash(data.password_hash, 12),
        email: data.email,
        phone: data.phone ? data.phone : null,
        role: data.role,
    })

    return user
}

exports.getAll = async (page, limit) => {
    const offset = (page - 1) * limit

    return await db.User.unscoped().findAndCountAll({
        order: [['updated_at', 'DESC']],
        offset: offset,
        limit: limit,
    })
}

exports.getById = async (id) => {
    const user = await db.User.findByPk(id)

    if (!user) {
        throw apiError(404, 'User not found')
    }

    return user
}

exports.update = async (id, data) => {
    const user = await db.User.unscoped().findByPk(id)

    if (!user) {
        throw apiError(404, 'User not found')
    }

    if (user.email !== data.email) {
        throw apiError(403, 'Email does not match')
    }

    if (user.password_hash !== data.password_hash) {
        data.password_hash = await bcrypt.hash(data.password_hash, 12)
    }

    const [updated] = await db.User.update(
        {
            name: data.name,
            password_hash: data.password_hash,
            phone: data.phone ? data.phone : null,
            role: data.role,
            updated_at: new Date(),
        },
        { where: { id: id } },
    )

    if (!updated) {
        throw apiError(404, 'User not found')
    }

    return updated
}

exports.delete = async (id, userId) => {
    const user = await this.getById(id)

    if (user.role === 'superadmin') {
        throw apiError(403, 'Superadmin users cannot be deleted')
    }

    if (id === userId) {
        throw apiError(400, 'You cannot delete your own account')
    }

    const deleted = await db.User.destroy({
        where: { id },
    })

    if (!deleted) {
        throw apiError(404, 'User not found')
    }

    return deleted
}
