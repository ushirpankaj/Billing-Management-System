'use strict'

const { v4: uuidv4 } = require('uuid')

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        return queryInterface.bulkInsert('categories', [
            {
                id: '209cd368-3f46-4ab0-bb3a-8e0e519c2fb9',
                name: 'Electronics',
                description: 'Electronic devices and accessories.',
            },
            {
                id: '1929def3-17b0-4d8e-9319-cfc37ddb4005',
                name: 'Computer Accessories',
                description:
                    'Keyboards, mice, monitors and other computer accessories.',
            },
            {
                id: '1316116b-a5a8-4e14-b29f-29941f96dace',
                name: 'Office Supplies',
                description:
                    'Stationery, notebooks, pens and office essentials.',
            },
            {
                id: '7d065584-3e83-460f-a1c3-8756177a123f',
                name: 'Furniture',
                description:
                    'Office chairs, desks, tables and storage furniture.',
            },
            {
                id: '87c9a869-496a-42a7-a274-2d32dbe3e37b',
                name: 'Mobile Accessories',
                description:
                    'Mobile chargers, cables, cases and screen protectors.',
            },
        ])
    },

    async down(queryInterface, Sequelize) {
        return queryInterface.bulkDelete('categories', null, {})
    },
}
