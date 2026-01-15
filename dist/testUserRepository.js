"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const UserRepository_1 = require("./UserRepository");
// Create a repository instance
const repository = new UserRepository_1.UserRepository('users.json');
// Add some users
console.log('Adding users...');
const user1 = repository.addUser('user1@example.com', 'password123');
const user2 = repository.addUser('user2@example.com', 'anotherpassword');
console.log('User 1:', user1);
console.log('User 2:', user2);
// Get users by ID
console.log('\nGetting users by ID:');
const retrievedUser1 = repository.getUserById(user1.id);
console.log('Retrieved User 1:', retrievedUser1);
const retrievedUser2 = repository.getUserById(user2.id);
console.log('Retrieved User 2:', retrievedUser2);
// Get all users
console.log('\nGetting all users:');
const allUsers = repository.getAllUsers();
allUsers.forEach(user => console.log(user));
