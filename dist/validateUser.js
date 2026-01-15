"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const User_1 = require("./User");
function generateId() {
    return `user-${Date.now()}`;
}
function testUserValidation() {
    console.log('Testing User Validation...');
    // Test email validation
    const validEmail = User_1.User.validateEmail('test@example.com');
    const invalidEmail = User_1.User.validateEmail('invalid-email');
    console.log('\nEmail Validation:');
    console.log(`Valid email (${validEmail.address}): ${validEmail.isValid ? 'Valid' : 'Invalid'}`);
    console.log(`Invalid email (${invalidEmail.address}): ${invalidEmail.isValid ? 'Valid' : 'Invalid'}`);
    // Test password validation
    const strongPassword = User_1.User.validatePassword('StrongPass1!');
    const weakPassword = User_1.User.validatePassword('weak');
    console.log('\nPassword Validation:');
    console.log(`Strong password (${strongPassword.value}): ${strongPassword.isStrong ? 'Strong' : 'Weak'}`);
    console.log(`Weak password (${weakPassword.value}): ${weakPassword.isStrong ? 'Strong' : 'Weak'}`);
    // Test User creation with valid data
    try {
        const userId = generateId();
        const user = new User_1.User(userId, validEmail, strongPassword);
        console.log('\nUser Creation:');
        console.log(`User ID: ${user.id}`);
        console.log(`Email: ${user.email.address} (${user.email.isValid ? 'Valid' : 'Invalid'})`);
        console.log(`Password strength: ${user.password.isStrong ? 'Strong' : 'Weak'}`);
        console.log('User created successfully!');
    }
    catch (error) {
        console.error('Error creating user:', error);
    }
    // Test User creation with invalid data
    try {
        const userId = generateId();
        const user = new User_1.User(userId, invalidEmail, weakPassword);
        console.log('\nUser Creation with Invalid Data:');
        console.log('This should not succeed!');
    }
    catch (error) {
        console.log('Correctly failed to create user with invalid data.');
    }
}
testUserValidation();
