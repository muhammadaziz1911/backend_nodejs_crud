const Joi = require("joi");

const validatCar = (car) => {
  const schema = Joi.object({
    title: Joi.string().min(3).required(),
    model: Joi.string().min(3).required(),
    description: Joi.string(),
    color: Joi.string().min(3).required(),
    horsePower: Joi.number().min(3).required(),
    carType: Joi.string().min(3).required(),
    charging: Joi.string(),
    weight: Joi.string().min(3).required(),
    gasoline: Joi.string().min(3).required(),
    yearMachine: Joi.string().min(3).required(),
    price: Joi.number().min(3).required(),
  });

  return schema.validate(car);
};

module.exports = {
  validatCar,
};
