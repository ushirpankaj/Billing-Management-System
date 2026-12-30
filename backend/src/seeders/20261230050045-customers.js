'use strict'
const { v4: uuidv4 } = require('uuid')

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        return queryInterface.bulkInsert('customers', [
            {
                id: '60d19e84-eb19-4ccd-9d61-36e9062354e9',
                name: 'John Doe',
                email: 'johndoe@email.com',
                phone: '9876543210',
                created_at: new Date(),
                updated_at: new Date(),
            },
            {
                id: 'a274b6f0-186b-4beb-9fdc-b527b2400b55',
                name: 'Jane Smith',
                email: 'janesmith@email.com',
                phone: '9876543211',
                created_at: new Date(),
                updated_at: new Date(),
            },
            {
                id: '84552c6b-0eba-48ff-bcf5-a1944431bd86',
                name: 'Robert Brown',
                email: 'robertbrown@email.com',
                phone: '9876543212',
                created_at: new Date(),
                updated_at: new Date(),
            },
            {
                id: 'b85257d5-856f-4ed8-b61a-cd836080be20',
                name: 'Emily Davis',
                email: 'emilydavis@email.com',
                phone: '9876543213',
                created_at: new Date(),
                updated_at: new Date(),
            },
            {
                id: '40d1d49a-1725-4ddb-8044-2116895c829d',
                name: 'Michael Wilson',
                email: 'michaelwilson@email.com',
                phone: '9876543214',
                created_at: new Date(),
                updated_at: new Date(),
            },
        ])
    },

    async down(queryInterface, Sequelize) {
        return queryInterface.bulkDelete('customers', null, {})
    },
}
