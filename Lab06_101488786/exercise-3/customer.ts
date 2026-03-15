class Customer {
  private _firstName: string;
  private _lastName: string;

  constructor(firstName: string, lastName: string) {
    this._firstName = firstName;
    this._lastName = lastName;
  }

  greeter(): void {
    console.log(`Hello, ${this._firstName} ${this._lastName}`);
  }
}

const customer = new Customer("John", "Smith");
customer.greeter();
