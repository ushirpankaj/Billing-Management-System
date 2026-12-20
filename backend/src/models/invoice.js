'use strict'
const { Model } = require('sequelize')
module.exports = (sequelize, DataTypes) => {
    class Invoice extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            Invoice.belongsTo(models.Customer, {
                foreignKey: 'customer_id',
                as: 'customer',
                onDelete: 'CASCADE',
                onUpdate: 'CASCADE',
            })

            Invoice.belongsTo(models.User, {
                foreignKey: 'user_id',
                as: 'user',
                onDelete: 'CASCADE',
                onUpdate: 'CASCADE',
            })

            Invoice.hasMany(models.InvoiceItem, {
                foreignKey: 'invoice_id',
                as: 'invoiceitems',
            })

            Invoice.hasMany(models.Payment, {
                foreignKey: 'invoice_id',
                as: 'payments',
            })
        }
    }
    Invoice.init(
        {
            id: {
                type: DataTypes.UUID,
                defaultValue: DataTypes.UUIDV4,
                primaryKey: true,
                allowNull: false,
            },
            customer_id: {
                type: DataTypes.UUID,
                allowNull: false,
            },
            user_id: {
                type: DataTypes.UUID,
                allowNull: false,
            },
            sub_total: {
                type: DataTypes.DECIMAL(12, 2),
                allowNull: false,
            },
            tax_amount: {
                type: DataTypes.DECIMAL(12, 2),
                allowNull: false,
            },
            discount: {
                type: DataTypes.DECIMAL(12, 2),
                allowNull: false,
            },
            total_amount: {
                type: DataTypes.DECIMAL(12, 2),
                allowNull: false,
            },
            paid_amount: {
                type: DataTypes.DECIMAL(12, 2),
                allowNull: false,
            },
            due_amount: {
                type: DataTypes.DECIMAL(12, 2),
                allowNull: false,
            },
            status: {
                type: DataTypes.ENUM(
                    'draft',
                    'unpaid',
                    'partially_paid',
                    'paid',
                    'cancelled',
                ),
                allowNull: false,
            },
        },
        {
            sequelize,
            modelName: 'Invoice',
            tableName: 'invoices',
            underscored: true,
            timestamps: true,
        },
    )
    return Invoice
}
