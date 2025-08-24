class Vehicle {
    constructor(type, make, model, year, mileage = 0, drive){
        this.type = type;
        this.make = make;
        this.model = model;
        this.year = year;
        this.mileage = mileage; 
        this.drive = mileage + drive;
    }
    getDetails() {
        return `This ${this.make} ${this.model} is a ${this.type} from ${this.year}. It has ${this.drive} miles.`;
   };
}



let vehicle1 = new Vehicle("Car", "Honda", "Civic", 2015, 0, 150);
let vehicle2 = new Vehicle("Truck", "Ford", "F150", 1994, 0, 12000);
let vehicle3 = new Vehicle("Motorcycle", "Suzuki", "Hyayabusa", 2025, 0, 10);
console.log(vehicle1.getDetails())
console.log(vehicle2.getDetails())
console.log(vehicle3.getDetails())

