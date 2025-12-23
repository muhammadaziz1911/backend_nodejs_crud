const { Op } = require("sequelize");
const { Car } = require("../models");

// PostCar
exports.createCar = async (req, res) => {
  try {
    const car = await Car.create(req.body);
    res.status(201).send(car);

  } catch (error) {
    res.status(500).send(error);
  }
}
    

exports.getCars = async (req, res) => {
  try {
    const cars = await Car.findAll();
    res.status(200).send(cars);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// searchCars

exports.searchCars = async (req, res) => {
  try {
    console.log("Query revieved:", req.query.query);

    const { query } = req.query;
    if (!query) {
      return res.status(400).send("Searcj query is required");
    }

    const cars = await Car.findAll({
      where: {
        [Op.or]: [
          { title: { [Op.iLike]: `%${query}` } },
          { model: { [Op.iLike]: `%${query}` } },
        ],
      },
    });

    res.status(200).send(cars);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

//getCarById 

exports.getCarById = async (req, res) => {
  try {
    const car = await Car.findByPk(req.params.id);
    if (!car) return res.status(404).send("Car not found");
    res.status(200).send(car);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// updateCar

exports.updateCar = async (req, res) => {
  if (error) return res.status(400).send(error.details[0].message);
  try {
    const car = await Car.findByPk(req.params.id);
    if (!car) return res.status(404).send("Car not found");
    await car.update(req.body);
    res.status(200).send(Car);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// deleteCar

exports.deleteCar = async (req, res) => {
  try {
    const car = await Car.findByPk(req.params.id);
    if (!car) return res.status(404).send("Car not found");

    const carData = car.toJSON();

    await car.destroy();
    res.status(204).send(carData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
