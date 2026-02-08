//***************************destructuring in js *******************************

const colors = ["red", "green", "blue", "yellow", "orange"];

// const color1= colors[0];
// const color2 = colors[1];
// const color3 = colors[2];

// const [color1, color2, color3] = colors;

// const [,,color3] = colors;
// const {3:color4, 4:color5,} = colors;
// const {3:color4, 4:color5,...color6} = colors;

const user = {
  name: "ashu",
  age: 24,
  address: {
    city: "patna",
    state: "bihar",
  },
};

// const name = user.name;
// const age  = user.age;

// const {name, age} = user;

// const {name: username, age: userage} = user;

// const {address: {city}} = user;
// const { address } = user;
// const { city } = address;


// function intro(userobj) {
//     console.log(userobj)
// }


// function intro({age, name}) {
//     console.log(age, name)
// }

// intro(user)


// function printColor([a, b,, g]) {
//     console.log(a, b, g)
// }


// function printColor({2:a, 3:b, 4:g}) {
//     console.log(a, b, g)
// }


// printColor(colors)
