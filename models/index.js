const Sequelize = require("sequelize");
const sequelize = require("../config/database");

const User = require("./user.model")(sequelize, Sequelize);
const Customer = require("./customer.model")(sequelize, Sequelize);
const Car = require("./carSchema.model")(sequelize, Sequelize);  
// <-- Qo‘shildi

// Agar assosiatsiyalar bo‘lsa
if (User.associate) User.associate(sequelize.models);
if (Customer.associate) Customer.associate(sequelize.models);
if (Car.associate) Car.associate(sequelize.models); // <-- Qo‘shildi

module.exports = { User, Customer, Car, sequelize };  