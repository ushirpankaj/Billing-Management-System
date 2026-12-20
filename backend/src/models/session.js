'use strict'
const { Model } = require('sequelize')
module.exports = (sequelize, DataTypes) => {
    class Session extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            Session.belongsTo(models.User, {
                foreignKey: 'user_id',
                as: 'users',
                onDelete: 'CASCADE',
                onUpdate: 'CASCADE',
            })
        }
    }
    Session.init(
        {
            id: {
                type: DataTypes.UUID,
                defaultValue: DataTypes.UUIDV4,
                primaryKey: true,
                allowNull: false,
            },

            user_id: {
                type: DataTypes.UUID,
                allowNull: false,
            },

            refresh_token_hash: {
                type: DataTypes.STRING,
                allowNull: false,
            },

            expires_at: {
                type: DataTypes.DATE,
                allowNull: false,
            },

            revoked_at: {
                type: DataTypes.DATE,
                allowNull: true,
                defaultValue: null,
            },

            user_agent: {
                type: DataTypes.STRING,
                allowNull: true,
            },

            ip_address: {
                type: DataTypes.STRING(45),
                allowNull: true,
            },
        },
        {
            sequelize,
            modelName: 'Session',
            tableName: 'sessions',
            timestamps: true,
            underscored: true,
        },
    )
    return Session
}
