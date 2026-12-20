'use strict'
const { Model } = require('sequelize')
module.exports = (sequelize, DataTypes) => {
    class User extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            User.hasMany(models.Session, {
                foreignKey: 'user_id',
                as: 'sessions',
            })

            User.hasMany(models.Invoice, {
                foreignKey: 'customer_id',
                as: 'invoices',
            })
        }
    }
    User.init(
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
                unique: true,
                allowNull: false,
            },

            password_hash: {
                type: DataTypes.STRING(255),
                allowNull: false,
            },

            phone: {
                type: DataTypes.STRING(15),
                allowNull: true,
            },

            role: {
                type: DataTypes.ENUM('admin', 'superadmin'),
                allowNull: false,
                defaultValue: 'admin',
            },

            is_active: {
                type: DataTypes.BOOLEAN,
                defaultValue: true,
                allowNull: false,
            },
        },
        {
            sequelize,
            modelName: 'User',
            tableName: 'users',
            timestamps: true,
            underscored: true,

            defaultScope: {
                attributes: {
                    exclude: ['password_hash'],
                },
            },
        },
    )
    return User
}
