import { Email } from './Email';
import { Password } from './Password';
import { UserId } from './UserId';

export class User {
  private readonly _id: UserId;
  private readonly _email: Email;
  private readonly _password: Password;

  constructor(id: UserId, email: Email, password: Password) {
    this._id = id;
    this._email = email;
    this._password = password;
  }

  get id(): UserId {
    return this._id;
  }

  get email(): Email {
    return this._email;
  }

  get password(): Password {
    return this._password;
  }

  toJSON(): object {
    return {
      id: this._id.toString(),
      email: this._email.toString(),
      password: this._password.toString()
    };
  }
}
