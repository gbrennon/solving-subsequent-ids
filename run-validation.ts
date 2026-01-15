#!/usr/bin/env node

import { Email } from './src/Email';
import { Password } from './src/Password';
import { User } from './src/User';
import { UserRepository } from './src/UserRepository';
import * as fs from 'fs';
import * as path from 'path';

// Create data directory if it doesn't exist
const dataDir = './data';
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir);
}

// Test Value Objects
console.log('=== Testing Value Objects ===');
try {
  const validEmail = new Email('test@example.com');
  const validPassword = new Password('securepassword123');
  console.log('✓ Valid Email and Password created');
  
  // Test invalid email
  try {
    new Email('invalid-email');
    console.log('✗ Invalid email should have failed');
  } catch (error: any) {
    console.log('✓ Invalid email correctly rejected:', error.message);
  }
  
  // Test invalid password
  try {
    new Password('short');
    console.log('✗ Invalid password should have failed');
  } catch (error: any) {
    console.log('✓ Invalid password correctly rejected:', error.message);
  }
} catch (error: any) {
  console.error('✗ Error testing Value Objects:', error);
}

// Test User Repository
console.log('\n=== Testing User Repository ===');
const repositoryFile = path.join(dataDir, 'users.json');

try {
  const userRepo = new UserRepository(repositoryFile);
  
  // Create a user
  const email = new Email('user@example.com');
  const password = new Password('securepassword123');
  const user = userRepo.createUser(email, password);
  console.log('✓ User created:', user.id);
  
  // Find user by ID
  const foundUser = userRepo.findUserById(user.id);
  if (foundUser) {
    console.log('✓ User found by ID:', foundUser.id);
  } else {
    console.log('✗ User not found by ID');
  }
  
  // Find user by email
  const foundByEmail = userRepo.findUserByEmail(email);
  if (foundByEmail) {
    console.log('✓ User found by email:', foundByEmail.id);
  } else {
    console.log('✗ User not found by email');
  }
  
  // Get all users
  const allUsers = userRepo.getAllUsers();
  console.log(`✓ Total users: ${allUsers.length}`);
  
} catch (error) {
  console.error('✗ Error testing User Repository:', error);
}

console.log('\n=== Test Complete ===');
