export class Password {
  private readonly _value: string;

  constructor(value: string) {
    this._value = value;
    this.validate();
  }

  get value(): string {
    return this._value;
  }

  private validate(): void {
    if (this._value.length < 8) {
      throw new Error('Password must be at least 8 characters');
    }
  }

  toString(): string {
    return this._value;
  }
}
