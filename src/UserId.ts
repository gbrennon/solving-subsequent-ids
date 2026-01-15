import { v7 as uuidv7 } from 'uuid';

export class UserId {
  private constructor(public readonly value: string) {}

  static generate(): UserId {
    return new UserId(uuidv7());
  }

  static fromValue(value: string): UserId {
    if (!value) {
      throw new Error('UserId cannot be empty');
    }
    return new UserId(value);
  }

  toString(): string {
    return this.value;
  }

  equals(other: UserId): boolean {
    return this.value === other.value;
  }
}
