const { Router } = require('express');
const customerRouter = Router();
const customerController = require("../controllers/customer.controller");

/**
 * @swagger
 * tags:
 *   - name: Customers
 *     description: Customer boshqaruvi
 */

/**
 * @swagger
 * /api/createCustomer:
 *   post:
 *     summary: Yangi customer yaratish
 *     tags: [Customers]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *                 format: email
 *               address:
 *                 type: string
 *     responses:
 *       201:
 *         description: Customer yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       409:
 *         description: Customer allaqachon mavjud
 *       500:
 *         description: Server xatosi
 */

customerRouter.post('/createCustomer', customerController.createCustomer);

/**
 * @swagger
 * /api/getCustomers:
 *   get:
 *     tags: [Customers]
 *     summary: Get all customers
 *     responses:
 *       200:
 *          description: List of customers
 *       500: 
 *          description: Server error
 */

customerRouter.get('/getCustomers', customerController.getCustomer);

/**
 * @swagger
 * /api/customers/search:
 *    get:
 *      tags: [Customers]
 *      summary: Search customers by name or email
 *      parameters:
 *        - in: query
 *          name: query
 *          schema:
 *             type: string
 *          required: true
 *          descriptions: Search query for customer name or email
 *      responses:
 *         200:
 *            descriptions: List of customers matching the search query
 *         400:
 *            descriptions: Search query is required 
 *         500: 
 *            descriptions: Server error
 */
customerRouter.get("/customers/search", customerController.searchCustomer);

/**
 * @swagger
 * /api/customers/{id}:
 *   get:
 *     tags: [Customers]
 *     summary: Get customer by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Customer ID
 *     responses:
 *       200:
 *         description: Customer details
 *       404:
 *         description: Customer not found
 *       500:
 *         description: Server error
 */
customerRouter.get("/customers/:id", customerController.getCustomerById);

/**
 * @swagger
 * /api/customers/{id}:
 *   put:
 *     tags: [Customers]
 *     summary: Update customer by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Customer ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               address:
 *                 type: string
 *     responses:
 *       200:
 *         description: Customer updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Customer not found
 *       500:
 *         description: Server error
 */
customerRouter.put("/customers/:id", customerController.updateCustomer);

/**
 * @swagger
 * /api/customers/{id}:
 *   delete:
 *     tags: [Customers]
 *     summary: Delete customer by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Customer ID
 *     responses:
 *       204:
 *         description: Customer deleted
 *       404:
 *         description: Customer not found
 *       500:
 *         description: Server error
 */
customerRouter.delete("/customers/:id", customerController.deleteCustomer);

module.exports = customerRouter
