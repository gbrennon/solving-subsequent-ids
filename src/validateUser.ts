import { User } from './User';
import { Email } from './Email';
import { Password } from './Password';
import { UserId } from './UserId';

// Test cases
try {
  const validEmail = new Email('test@example.com');
  const validPassword = new Password('securepassword');
  const validUserId = UserId.generate();
  const validUser = new User(validUserId, validEmail, validPassword);
  
  console.log('Testing valid user:');
  console.log('User created successfully:', validUser.id.toString());
  
  // Test invalid email
  try {
    const invalidEmail = new Email('invalid-email');
    console.log('ERROR: Invalid email should have thrown an exception');
  } catch (error: any) {
    console.log('\nTesting invalid email:');
    console.log('Correctly caught error:', error.message);
  }
  
  // Test invalid password
  try {
    const invalidPassword = new Password('short');
    console.log('ERROR: Invalid password should have thrown an exception');
  } catch (error: any) {
    console.log('\nTesting invalid password:');
    console.log('Correctly caught error:', error.message);
  }
} catch (error: any) {
  console.error('Unexpected error:', error.message);
}
