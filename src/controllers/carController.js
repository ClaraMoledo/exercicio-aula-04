const carRepository = require('../repositories/carRepository');

//Listar
async function listCars(req, res) {
    const cars = await carRepository.getAllCars();
    res.json(cars);
}

//Buscar por ID
async function getCar(req, res) {
    const car = await carRepository.getCarById(req.params.id);
    if (!car) {
        return res.status(404).json({ erro: "Carro não encontrado" });
    }
    res.json(car);
}

//Criar
async function createCar(req, res) {
    const car = await carRepository.createCar(req.body);
    res.status(201).json(car);
}

//Atualizar
async function updateCar(req, res) {
    const atualizado = await carRepository.updateCar(req.params.id, req.body);
    if (!atualizado) {
        return res.status(404).json({ erro: "Carro não encontrado" });
    }
    const updatedCar = await carRepository.getCarById(req.params.id);
    res.json(updatedCar);
}

//Deletar
async function deleteCar(req, res) {
    const deletado = await carRepository.deleteCar(req.params.id);
    if (!deletado) {
        return res.status(404).json({ erro: "Carro não encontrado" });
    }
    res.status(204).send();
}

module.exports = { listCars, getCar, createCar, updateCar, deleteCar };