const { Sequelize } = require('sequelize')
const configData = require('./config.json')

const sequelize = new Sequelize(configData.development)

module.exports = sequelize
