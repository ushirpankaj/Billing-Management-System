'use strict'
const { v4: uuidv4 } = require('uuid')

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        return queryInterface.bulkInsert('products', [
            // Electronics
            {
                id: uuidv4(),
                category_id: '209cd368-3f46-4ab0-bb3a-8e0e519c2fb9',
                name: 'LED Monitor',
                description: '24-inch Full HD LED monitor.',
                unit_price: 8500.0,
                discounted_unit_price: 8000,
                tax_rate: 18.0,
                stock_quantity: 25,
            },
            {
                id: uuidv4(),
                category_id: '209cd368-3f46-4ab0-bb3a-8e0e519c2fb9',
                name: 'Bluetooth Speaker',
                description: 'Portable wireless Bluetooth speaker.',
                unit_price: 2500.0,
                discounted_unit_price: 2333.33,
                tax_rate: 18.0,
                stock_quantity: 40,
            },

            // Computer Accessories
            {
                id: uuidv4(),
                category_id: '1929def3-17b0-4d8e-9319-cfc37ddb4005',
                name: 'Mechanical Keyboard',
                description: 'USB mechanical keyboard with RGB lighting.',
                unit_price: 1800.0,
                discounted_unit_price: 1500,
                tax_rate: 18.0,
                stock_quantity: 30,
            },
            {
                id: uuidv4(),
                category_id: '1929def3-17b0-4d8e-9319-cfc37ddb4005',
                name: 'Wireless Mouse',
                description: 'Ergonomic wireless optical mouse.',
                unit_price: 750.0,
                discounted_unit_price: 125.5,
                tax_rate: 18.0,
                stock_quantity: 50,
            },

            // Office Supplies
            {
                id: uuidv4(),
                category_id: '1316116b-a5a8-4e14-b29f-29941f96dace',
                name: 'Notebook',
                description: 'A4 ruled notebook with 200 pages.',
                unit_price: 120.0,
                discounted_unit_price: 99.59,
                tax_rate: 12.0,
                stock_quantity: 100,
            },
            {
                id: uuidv4(),
                category_id: '1316116b-a5a8-4e14-b29f-29941f96dace',
                name: 'Ball Pen Pack',
                description: 'Pack of 10 blue ballpoint pens.',
                unit_price: 100.0,
                discounted_unit_price: 95.55,
                tax_rate: 12.0,
                stock_quantity: 80,
            },

            // Furniture
            {
                id: uuidv4(),
                category_id: '7d065584-3e83-460f-a1c3-8756177a123f',
                name: 'Office Chair',
                description: 'Adjustable ergonomic office chair.',
                unit_price: 5500.0,
                discounted_unit_price: 5255.78,
                tax_rate: 18.0,
                stock_quantity: 15,
            },
            {
                id: uuidv4(),
                category_id: '7d065584-3e83-460f-a1c3-8756177a123f',
                name: 'Office Desk',
                description: 'Wooden office desk with storage drawer.',
                unit_price: 7500.0,
                discounted_unit_price: 7350,
                tax_rate: 18.0,
                stock_quantity: 10,
            },

            // Mobile Accessories
            {
                id: uuidv4(),
                category_id: '87c9a869-496a-42a7-a274-2d32dbe3e37b',
                name: 'USB Type-C Charger',
                description: 'Fast charging 25W USB Type-C adapter.',
                unit_price: 900.0,
                discounted_unit_price: 888.88,
                tax_rate: 18.0,
                stock_quantity: 45,
            },
            {
                id: uuidv4(),
                category_id: '87c9a869-496a-42a7-a274-2d32dbe3e37b',
                name: 'USB Type-C Cable',
                description: 'Durable 1-meter USB Type-C charging cable.',
                unit_price: 250.0,
                discounted_unit_price: 240.25,
                tax_rate: 18.0,
                stock_quantity: 100,
            },
        ])
    },

    async down(queryInterface, Sequelize) {
        return queryInterface.bulkDelete('products', null, {})
    },
}
