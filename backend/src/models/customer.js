'use strict'
const { Model } = require('sequelize')
module.exports = (sequelize, DataTypes) => {
    class Customer extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            Customer.hasMany(models.Invoice, {
                foreignKey: 'customer_id',
                as: 'invoices',
            })
        }
    }
    Customer.init(
        {
            id: {
                type: DataTypes.UUID,
                defaultValue: DataTypes.UUIDV4,
                primaryKey: true,
                allowNull: false,
            },
            name: {
                type: DataTypes.STRING(100),
                allowNull: false,
            },
            email: {
                type: DataTypes.STRING(150),
                allowNull: false,
            },
            phone: {
                type: DataTypes.STRING(10),
                allowNull: false,
            },
        },
        {
            sequelize,
            modelName: 'Customer',
            tableName: 'customers',
            timestamps: true,
            underscored: true,
        },
    )
    return Customer
}
