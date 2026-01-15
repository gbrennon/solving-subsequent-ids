#!/usr/bin/env node

import { Email } from './Email';
import { Password } from './Password';
import { UserRepository } from './UserRepository';
import { UserId } from './UserId';
import * as fs from 'fs';
import * as readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const DATA_FILE = './data/users.json';
const userRepository = new UserRepository(DATA_FILE);

async function askQuestion(question: string): Promise<string> {
  return new Promise((resolve) => {
    rl.question(question, resolve);
  });
}

async function registerUser() {
  try {
    const email = await askQuestion('Enter email: ');
    const password = await askQuestion('Enter password: ');
    
    const emailVO = new Email(email);
    const passwordVO = new Password(password);
    
    const existingUser = userRepository.findUserByEmail(emailVO);
    if (existingUser) {
      console.log('Error: Email already registered');
      return;
    }
    
    const user = userRepository.createUser(emailVO, passwordVO);
    console.log(`User registered successfully with ID: ${user.id.toString()}`);
  } catch (error: any) {
    console.log('Error registering user:', error.message);
  }
}

async function getUser() {
  try {
    const id = await askQuestion('Enter user ID: ');
    const userId = UserId.fromValue(id);
    const user = userRepository.findUserById(userId);
    
    if (user) {
      console.log('User found:');
      console.log(`ID: ${user.id.toString()}`);
      console.log(`Email: ${user.email.toString()}`);
      console.log(`Password: ${user.password.toString()}`);
    } else {
      console.log('User not found');
    }
  } catch (error: any) {
    console.log('Error getting user:', error.message);
  }
}

async function deleteUser() {
  try {
    const id = await askQuestion('Enter user ID: ');
    const userId = UserId.fromValue(id);
    const user = userRepository.findUserById(userId);
    
    if (user) {
      // Create a new array without the user to delete
      const users = userRepository.getAllUsers().filter(u => !u.id.equals(userId));
      userRepository['users'] = users;
      userRepository.saveToFile();
      console.log('User deleted successfully');
    } else {
      console.log('User not found');
    }
  } catch (error: any) {
    console.log('Error deleting user:', error.message);
  }
}

async function getUserByEmail() {
  try {
    const email = await askQuestion('Enter email: ');
    const emailVO = new Email(email);
    const user = userRepository.findUserByEmail(emailVO);
    
    if (user) {
      console.log('User found:');
      console.log(`ID: ${user.id.toString()}`);
      console.log(`Email: ${user.email.toString()}`);
      console.log(`Password: ${user.password.toString()}`);
    } else {
      console.log('User not found');
    }
  } catch (error: any) {
    console.log('Error getting user by email:', error.message);
  }
}

async function main() {
  while (true) {
    console.log('User Management CLI');
    console.log('1. Register user');
    console.log('2. Get user by ID');
    console.log('3. Get user by email');
    console.log('4. Delete user');
    console.log('5. Exit');
    
    const choice = await askQuestion('Select an option (1-5): ');
    
    switch (choice) {
      case '1':
        await registerUser();
        break;
      case '2':
        await getUser();
        break;
      case '3':
        await getUserByEmail();
        break;
      case '4':
        await deleteUser();
        break;
      case '5':
        console.log('Exiting...');
        rl.close();
        process.exit(0);
        break;
      default:
        console.log('Invalid option');
    }
    
    // Ask to continue or exit
    const continueChoice = await askQuestion('Do you want to perform another action? (y/n): ');
    if (continueChoice.toLowerCase() !== 'y') {
      console.log('Exiting...');
      rl.close();
      process.exit(0);
    }
  }
}

main().catch(error => {
  console.error('Unexpected error:', error);
  rl.close();
  process.exit(1);
});
