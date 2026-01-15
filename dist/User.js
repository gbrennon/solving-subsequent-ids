"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = exports.Password = exports.Email = void 0;
class Email {
    constructor(value) {
        if (!this.validate(value)) {
            throw new Error('Invalid email format');
        }
        this.value = value;
    }
    getValue() {
        return this.value;
    }
    validate(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
}
exports.Email = Email;
class Password {
    constructor(value) {
        if (!this.validate(value)) {
            throw new Error('Password must be at least 8 characters');
        }
        this.value = value;
    }
    getValue() {
        return this.value;
    }
    validate(password) {
        return password.length >= 8;
    }
}
exports.Password = Password;
class User {
    constructor(id, email, password) {
        this.id = id;
        this.email = new Email(email);
        this.password = new Password(password);
    }
    getEmail() {
        return this.email.getValue();
    }
    getPassword() {
        return this.password.getValue();
    }
}
exports.User = User;
