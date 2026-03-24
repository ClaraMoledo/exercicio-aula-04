const User = require('../models/userModel');

async function getAllUsers() {
    return await User.find();
}

async function getUserById(id) {
    return await User.findById(id);
}

async function createUser(user) {
    const newUser = new User(user);
    return await newUser.save();
}

async function updateUser(id, user) {
    return await User.findByIdAndUpdate(id, user, { new: true });
}

async function deleteUser(id) {
    return await User.findByIdAndDelete(id);
}

module.exports = {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser
};
