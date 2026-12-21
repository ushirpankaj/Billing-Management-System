'use strict'
/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('invoices', {
            id: {
                type: Sequelize.UUID,
                defaultValue: Sequelize.UUIDV4,
                primaryKey: true,
                allowNull: false,
            },
            customer_id: {
                type: Sequelize.UUID,
                allowNull: false,
                references: {
                    model: 'customers',
                    key: 'id',
                    onUpdate: 'CASCADE',
                    onDelete: 'CASCADE',
                },
            },
            user_id: {
                type: Sequelize.UUID,
                allowNull: false,
                references: {
                    model: 'users',
                    key: 'id',
                    onUpdate: 'CASCADE',
                    onDelete: 'CASCADE',
                },
            },
            sub_total: {
                type: Sequelize.DECIMAL(12, 2),
                allowNull: false,
            },
            tax_amount: {
                type: Sequelize.DECIMAL(12, 2),
                allowNull: false,
            },
            discount: {
                type: Sequelize.DECIMAL(12, 2),
                allowNull: false,
            },
            total_amount: {
                type: Sequelize.DECIMAL(12, 2),
                allowNull: false,
            },
            paid_amount: {
                type: Sequelize.DECIMAL(12, 2),
                allowNull: false,
            },
            due_amount: {
                type: Sequelize.DECIMAL(12, 2),
                allowNull: false,
            },
            status: {
                type: Sequelize.ENUM(
                    'draft',
                    'unpaid',
                    'partially_paid',
                    'paid',
                    'cancelled',
                ),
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
        await queryInterface.dropTable('invoices')
    },
}
