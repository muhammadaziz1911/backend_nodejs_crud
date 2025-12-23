const { Op } = require("sequelize");
const { Customer } = require("../models");
const { validateCustomer } = require("../validation/customer.validation");

// PostCustomer

exports.createCustomer = async (req, res) => {
  const { error } = validateCustomer(req.body);
  if (error) res.status(400).send(error.details[0].message);

  const { name, email, adress } = req.body;

  try {
    const existingCustomer = await Customer.findOne({ where: { name } });
    if (existingCustomer) {
      return res.status(400).json({ message: "Bu user maavjud" });
    }

    const user = await Customer.create({ name, email, adress });

    res.status(201).json(customer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// getCustomer

exports.getCustomer = async (req, res) => {
  try {
    const customer = await Customer.findAll();
    res.status(200).send(customer);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// getSearchCustomer

exports.searchCustomer = async (req, res) => {
  try {
    console.log("Query recieved:", req.query.query);

    const { query } = req.query;
    if (!query) {
      return res.status(400).send("Search query is required");
    }

    const customer = await Customer.findAll({
      where: {
        [Op.or]: [
          { name: { [Op.iLike]: `%${query}` } },
          { email: { [Op.iLike]: `%${query}` } },
        ],
      },
    });

    res.status(200).send(users);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// getCustomerById

exports.getCustomerById = async (req, res) => {
  try {
    const customer = await Customer.findByPk(req.params.id);
    if (!customer) return res.status(404).send("Customer not found");
    res.status(200).send(customer);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// updateCustomer

exports.updateCustomer = async (req, res) => {
  const { error } = validateCustomer(req.body);
  if (error) return res.status(400).send(error.details[0].message);
  try {
    const Customer = await Customer.findByPk(req.params.id);
    if (!user) return res.status(404).send("Customer not found");
    await Customer.udpate(req.body);
    res.status(200).send(Customer);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// deleteCustomer

exports.deleteCustomer = async (req, res) => {
  try {
    const user = await Customer.findByPk(req.params.id);
    if (!customer) return res.status(404).send("Customer not found");

    const customerData = user.toJSON();

    await user.destroy();
    res.status(204).send(customerData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
