'use strict'
const bcrypt = require('bcrypt')
const { v4: uuidv4 } = require('uuid')

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        return queryInterface.bulkInsert('users', [
            {
                id: '59e6273e-25dd-44c4-86f0-9cb3979dfdd4',
                name: 'Superadmin',
                email: 'ushirpankaj98@gmail.com',
                password_hash: await bcrypt.hash('Pankaj@98', 12),
                phone: null,
                role: 'superadmin',
                is_active: true,
                created_at: new Date(),
                updated_at: new Date(),
            },
        ])
    },

    async down(queryInterface, Sequelize) {
        return queryInterface.bulkDelete('users', null, {})
    },
}
