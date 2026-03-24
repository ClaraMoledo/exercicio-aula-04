const db = require('../config/mysql')
const Car = require('../models/carModel');

//Listar
async function getAllCars() {
    const [rows] = await db.query('SELECT * FROM carros');
    return rows.map(row => new Car(row.id, row.modelo, row.marca, row.ano));
}

//Buscar por ID
async function getCarById(id) {
    const [rows] = await db.query('SELECT * FROM carros WHERE id = ?', [id]);
    return rows.length > 0 ? new Car(rows[0].id, rows[0].modelo, rows[0].marca, rows[0].ano) : null;
}

//Criar
async function createCar(car) {
    const [result] = await db.query('INSERT INTO carros SET ?', car);
    return new Car(result.insertId, car.modelo, car.marca, car.ano);
}

//Atualizar
async function updateCar(id, car) {
    const [result] = await db.query('UPDATE carros SET ? WHERE id = ?', [car, id]);
    return result.affectedRows > 0;
}

//Deletar
async function deleteCar(id) {
    const [result] = await db.query('DELETE FROM carros WHERE id = ?', [id]);
    return result.affectedRows > 0;
}

module.exports = {
    getAllCars,
    getCarById,
    createCar,
    updateCar,
    deleteCar
};
