'use strict'
const { Model } = require('sequelize')
module.exports = (sequelize, DataTypes) => {
    class Payment extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            Payment.belongsTo(models.Invoice, {
                foreignKey: 'invoice_id',
                as: 'invoice',
            })
        }
    }
    Payment.init(
        {
            id: {
                type: DataTypes.UUID,
                defaultValue: DataTypes.UUIDV4,
                primaryKey: true,
                allowNull: false,
            },
            invoice_id: {
                type: DataTypes.UUID,
                allowNull: true,
            },
            payment_date: {
                type: DataTypes.DATE,
                allowNull: true,
            },
            amount: {
                type: DataTypes.DECIMAL(12, 2),
                allowNull: false,
            },
            payment_method: {
                type: DataTypes.ENUM('cash', 'upi', 'card'),
                allowNull: false,
            },
        },
        {
            sequelize,
            modelName: 'Payment',
            tableName: 'payments',
            underscored: true,
            timestamps: true,
        },
    )
    return Payment
}
