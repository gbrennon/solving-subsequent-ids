"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const User_1 = require("./User");
function validateUser(user) {
    try {
        // The validation happens in the constructor, so if we got here, it's valid
        return true;
    }
    catch (error) {
        if (error instanceof Error) {
            console.error(error.message);
        }
        return false;
    }
}
// Test cases
try {
    const validUser = new User_1.User('1', 'test@example.com', 'securepassword');
    console.log('Testing valid user:');
    console.log(validateUser(validUser)); // Should be true
}
catch (error) {
    console.error('Failed to create valid user:', error);
}
try {
    const invalidUser = new User_1.User('2', 'invalid-email', 'short');
    console.log('\nTesting invalid user:');
    console.log(validateUser(invalidUser)); // Should be false
}
catch (error) {
    if (error instanceof Error) {
        console.error('Failed to create invalid user:', error.message);
    }
}
