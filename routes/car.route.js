const express = require("express");
const carRouter = express.Router();

const carController = require("../controllers/car.controller");

/**
 * @swagger
 * tags:
 *    name: Cars
 *    description: Avtomobil boshqaruvi
 */

/**
 * @swagger
 * /api/createCar:
 *   post:
 *     summary: Yangi avtomobil yaratish
 *     tags: [Cars]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               model:
 *                 type: string
 *               description:
 *                 type: string
 *               color:
 *                 type: string
 *               horsePower:
 *                 type: number
 *               carType:
 *                 type: string
 *               charging:
 *                 type: string
 *               weight:
 *                 type: string
 *               gasoline:
 *                 type: string
 *               yearMachine:
 *                 type: string
 *               price:
 *                 type: number
 *     responses:
 *       201:
 *          description: Avtomobil yaratildi
 *       400:
 *          description: Validatsiya xatosi
 *       409:
 *          description: Avtomobil allaqachon mavjud
 *       500:
 *          description: Server xatosi
 */
carRouter.post("/createCar", carController.createCar);

/**
 * @swagger
 * /api/cars:
 *   get:
 *     tags: [Cars]
 *     summary: Get all cars
 *     responses:
 *       200:
 *         description: List of cars
 *       500:
 *         description: Server error
 *         required: true
 */
carRouter.get("/cars", carController.getCars);

/**
 * @swagger
 * /api/cars/search:
 *   get:
 *     tags: [Cars]
 *     summary: Search cars by name or email
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query for car title or model
 *     responses:
 *       200:
 *         description: List of cars matching the search query
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
carRouter.get("/cars/search", carController.searchCars);

/**
 * @swagger
 * /api/cars/{id}:
 *   get:
 *     tags: [Cars]
 *     summary: Get car by Id
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Car Id
 *     responses:
 *       200:
 *         description: Car details
 *       404:
 *         description: Car not found
 *       500:
 *         description: Server error
 */
carRouter.get("/cars/:id", carController.getCarById);

/**
 * @swagger
 * /api/cars/{id}:
 *   put:
 *     tags: [Cars]
 *     summary: Update car by Id
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Car Id
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               model:
 *                 type: string
 *     responses:
 *       200:
 *         description: Car updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: User not found
 *       500:
 *         description: Server error
 */
carRouter.put("/cars/:id", carController.updateCar);

/**
 * @swagger
 * /api/cars/{id}:
 *   delete:
 *     tags: [Cars]
 *     summary: Delete car by Id
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Car Id
 *     responses:
 *       204:
 *         description: Car deleted
 *       404:
 *         description: Car not found
 *       500:
 *         description: Server error
 */
carRouter.delete("/cars/:id", carController.deleteCar);

module.exports = carRouter;
