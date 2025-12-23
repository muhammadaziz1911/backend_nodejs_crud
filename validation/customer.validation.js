const Joi = require("joi");

const validateCustomer = (customer) => {
  const schema = Joi.object({
    name: Joi.string().min(3).required(),
    email: Joi.string().email().required(),
    adress: Joi.string().min(6).required(),
  });

  return schema.validate(customer);
};

module.exports = {
  validateCustomer,
};
