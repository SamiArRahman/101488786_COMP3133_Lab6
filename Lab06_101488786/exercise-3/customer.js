var Customer = /** @class */ (function () {
    function Customer(firstName, lastName) {
        this._firstName = firstName;
        this._lastName = lastName;
    }
    Customer.prototype.greeter = function () {
        console.log("Hello, ".concat(this._firstName, " ").concat(this._lastName));
    };
    return Customer;
}());
var customer = new Customer("John", "Smith");
customer.greeter();
