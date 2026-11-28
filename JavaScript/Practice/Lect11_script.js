const student0 = {
  Fullname: "Saurabh",
  marks: 98.7,
  PrintMarks: () => {
    console.log("Marks=", this.marks);
  },
};

const employee = {
  calcTax() {
    console.log("Tax rate is 10%");
  },
};

const KaranArjun = {
  salary: 5000,
};

KaranArjun.__proto__ = employee;

// ********************************************************************************************

// Classes

class ToyotaCar {
  constructor() {
    console.log("constructor has been call");
  }
  start() {
    console.log("start");
  }

  stop() {
    console.log("stop");
  }
  setbrand(brand) {
    this.brandname = brand;
  }
}

let Fortuner = new ToyotaCar();
let Inova = new ToyotaCar();
Inova.setbrand("Inova");
Fortuner.setbrand("fortuner");
// ********************************************************************************************

// Inheritance

class person {
  //parent class
  eat() {
    console.log("I can eat");
  }

  sleep() {
    console.log("I can Sleep");
  }
}

class engineer extends person {
  // Child class, we have inherit parent class properties here
  work() {
    console.log(" I can work");
  }
}

let saurabobj = new engineer();

// Exercise

class user {

    constructor(name, email){
        this.name= name;
        this.email = email;
    }
    veiw(){
        console.log("this is website date")
    }
}

let student = new user('Saurabh', 'abc@gmail.com');
let student_1 = new user('Saurabh1', 'abc1@gmail.com'); 
