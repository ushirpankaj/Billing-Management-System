'use strict'
const { Model } = require('sequelize')
module.exports = (sequelize, DataTypes) => {
    class InvoiceItem extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            InvoiceItem.belongsTo(models.Invoice, {
                foreignKey: 'invoice_id',
                as: 'invoice',
                onUpdate: 'CASCADE',
                onDelete: 'CASCADE',
            })

            InvoiceItem.belongsTo(models.Product, {
                foreignKey: 'product_id',
                as: 'product',
                onUpdate: 'CASCADE',
                onDelete: 'CASCADE',
            })
        }
    }
    InvoiceItem.init(
        {
            id: {
                type: DataTypes.UUID,
                defaultValue: DataTypes.UUIDV4,
                primaryKey: true,
                allowNull: false,
            },
            invoice_id: {
                type: DataTypes.UUID,
                allowNull: false,
            },
            product_id: {
                type: DataTypes.UUID,
                allowNull: false,
            },
            // product_name: {
            //     type: DataTypes.STRING,
            //     allowNull: false,
            // },
            // unit_price: {
            //     type: DataTypes.DECIMAL(12, 2),
            //     allowNull: false,
            // },
            quantity: {
                type: DataTypes.INTEGER,
                allowNull: false,
            },
            price: {
                type: DataTypes.DECIMAL(12, 2),
                allowNull: false,
            },
            discounted_price: {
                type: DataTypes.DECIMAL(12, 2),
                allowNull: false,
            },
            // tax_rate: {
            //     type: DataTypes.DECIMAL(12, 2),
            //     allowNull: false,
            // },
            tax_amount: {
                type: DataTypes.DECIMAL(12, 2),
                allowNull: false,
            },
            total: {
                type: DataTypes.DECIMAL(12, 2),
                allowNull: false,
            },
        },
        {
            sequelize,
            modelName: 'InvoiceItem',
            tableName: 'invoiceitems',
            underscored: true,
            timestamps: true,
        },
    )
    return InvoiceItem
}
