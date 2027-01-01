'use strict'
/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('invoiceitems', {
            id: {
                type: Sequelize.UUID,
                defaultValue: Sequelize.UUIDV4,
                primaryKey: true,
                allowNull: false,
            },
            invoice_id: {
                type: Sequelize.UUID,
                allowNull: false,
                references: {
                    model: 'invoices',
                    key: 'id',
                },
                onUpdate: 'CASCADE',
                onDelete: 'CASCADE',
            },
            product_id: {
                type: Sequelize.UUID,
                allowNull: false,
                references: {
                    model: 'products',
                    key: 'id',
                },
                onUpdate: 'CASCADE',
                onDelete: 'CASCADE',
            },
            // product_name: {
            //     type: Sequelize.STRING,
            //     allowNull: false,
            // },
            // unit_price: {
            //     type: Sequelize.DECIMAL(12, 2),
            //     allowNull: false,
            // },
            quantity: {
                type: Sequelize.INTEGER,
                allowNull: false,
            },
            price: {
                type: Sequelize.DECIMAL(12, 2),
                allowNull: false,
            },
            discounted_price: {
                type: Sequelize.DECIMAL(12, 2),
                allowNull: false,
            },
            // tax_rate: {
            //     type: Sequelize.DECIMAL(12, 2),
            //     allowNull: false,
            // },
            tax_amount: {
                type: Sequelize.DECIMAL(12, 2),
                allowNull: false,
            },
            total: {
                type: Sequelize.DECIMAL(12, 2),
                allowNull: false,
            },
            created_at: {
                allowNull: false,
                type: Sequelize.DATE,
            },
            updated_at: {
                allowNull: false,
                type: Sequelize.DATE,
            },
        })
    },
    async down(queryInterface, Sequelize) {
        await queryInterface.dropTable('invoiceitems')
    },
}
