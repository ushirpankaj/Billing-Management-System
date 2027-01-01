'use strict'
const { Model } = require('sequelize')
module.exports = (sequelize, DataTypes) => {
    class Product extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            Product.belongsTo(models.Category, {
                foreignKey: 'category_id',
                as: 'category',
            })

            Product.hasMany(models.InvoiceItem, {
                foreignKey: 'product_id',
                as: 'products',
            })
        }
    }
    Product.init(
        {
            id: {
                type: DataTypes.UUID,
                defaultValue: DataTypes.UUIDV4,
                primaryKey: true,
                allowNull: false,
            },
            category_id: {
                type: DataTypes.UUID,
                allowNull: false,
            },
            name: {
                type: DataTypes.STRING(100),
                allowNull: false,
            },
            description: {
                type: DataTypes.TEXT,
                allowNull: false,
            },
            unit_price: {
                type: DataTypes.DECIMAL(12, 2),
                allowNull: false,
                validate: {
                    min: 0,
                },
            },
            discounted_unit_price: {
                type: DataTypes.DECIMAL(12, 2),
                allowNull: false,
            },
            tax_rate: {
                type: DataTypes.DECIMAL(5, 2),
                allowNull: false,
                validate: {
                    min: 0,
                    max: 100,
                },
            },
            stock_quantity: {
                type: DataTypes.INTEGER,
                allowNull: false,
                validate: {
                    min: 0,
                    isInt: true,
                },
            },
        },
        {
            sequelize,
            modelName: 'Product',
            tableName: 'products',
            timestamps: true,
            underscored: true,
        },
    )
    return Product
}
