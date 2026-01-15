import { User } from './User';
import { Email } from './Email';
import { Password } from './Password';
import { UserId } from './UserId';
import * as fs from 'fs';

export class UserRepository {
  private readonly filePath: string;
  private users: User[] = [];

  constructor(filePath: string) {
    this.filePath = filePath;
    this.loadFromFile();
  }

  private loadFromFile(): void {
    try {
      if (fs.existsSync(this.filePath)) {
        const data = fs.readFileSync(this.filePath, 'utf8');
        if (data.trim() !== '') {
          const usersData = JSON.parse(data);
          this.users = usersData.map((userData: any) => {
            // Handle existing sequential IDs by converting them to UUIDs
            let userId: UserId;
            const id = userData.id.toString();
            
            if (!id.includes('-')) {
              // This is a sequential ID, convert it to a UUID
              userId = UserId.generate();
            } else {
              userId = UserId.fromValue(id);
            }
            
            return new User(userId, new Email(userData.email), new Password(userData.password));
          });
        }
      }
    } catch (error) {
      console.error('Error loading users from file:', error);
    }
  }

  saveToFile(): void {
    try {
      const usersData = this.users.map(user => user.toJSON());
      fs.writeFileSync(this.filePath, JSON.stringify(usersData, null, 2));
    } catch (error) {
      console.error('Error saving users to file:', error);
    }
  }

  createUser(email: Email, password: Password): User {
    const userId = UserId.generate();
    const user = new User(userId, email, password);
    this.users.push(user);
    this.saveToFile();
    return user;
  }

  findUserByEmail(email: Email): User | undefined {
    return this.users.find(user => user.email.toString() === email.toString());
  }

  findUserById(userId: UserId): User | undefined {
    return this.users.find(user => user.id.equals(userId));
  }

  getAllUsers(): User[] {
    return this.users;
  }
}
