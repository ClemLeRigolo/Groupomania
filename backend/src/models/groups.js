const Sequelize = require('sequelize')
const db = require('./database.js')
const groups = db.define('groups', {
    id: {
        primaryKey: true,
        type: Sequelize.INTEGER,
        autoIncrement: true
    },
    name: {
        type: Sequelize.STRING(128),
        validate: {
            is: /^[a-z\-'\s]{1,128}$/i
        }
    }
}, { timestamps: false })