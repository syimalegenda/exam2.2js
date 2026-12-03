//задание 1.1
const multiplyArrow = (a,b) => a*b;
const isEven = number => number %2 == 0;

console.log(multiplyArrow(5,5));
console.log(multiplyArrow(5,6));
console.log(multiplyArrow(5,7));
console.log(multiplyArrow(5,8));


console.log(isEven(10));
console.log(isEven(13));
console.log(isEven(14));
console.log(isEven(15));

//задание 1.2

function countVowels(str) {
  const vowels = "aeiouyаеёиоуыэюя";
  const lowerStr = str.toLowerCase();
  let count = 0;

  for (let i = 0; i < lowerStr.length; i++) {
    if (vowels.includes(lowerStr[i])) {
      count++;
    }
  }

  return count;
}


console.log(countVowels("привет"))
console.log(countVowels("java-script"))
console.log(countVowels("олег"))




function reverseString(word) {
  let reversed = "";

  for (let i = word.length - 1; i >= 0; i--) {
    reversed += word[i];
  }

  return reversed;
}


console.log(reverseString("hello"))
console.log(reverseString("привет"))



function factorial(n) {
  let result = 1;

  for (let i = 1; i <= n; i++) {
    result = result * i;
  }

  return result;
}

console.log(factorial(5));
console.log(factorial(6));
console.log(factorial(7));
console.log(factorial(8));
console.log(factorial(9));


function sumTo(n) {
  let result = 0;

  for (let i = 1; i <= n; i++) {
    result = result + i;
  }

  return result;
}

console.log(sumTo(8))
console.log(sumTo(3))


function createProduct(name, price) {
  return {
    name: name,
    price: price,
    currency: "сом"
  };
}

const product1 = createProduct("ноутбук", 65000);
const product2 = createProduct("планшет", 50000);

console.log(product1);
console.log(product2);


//задание 2



const products = [
  { name: "Ноутбук", price: 45000, inStock: true },
  { name: "Мышь", price: 800, inStock: false },
  { name: "Клавиатура", price: 2500, inStock: true },
  { name: "Монитор", price: 15000, inStock: true },
  { name: "Наушники", price: 3200, inStock: false }
];



console.log(products.map(p => p.name));
console.log(products.filter(p => p.inStock === true));
console.log(products.find(p => p.price > 10000));
console.log(products.reduce((sum, p) => sum + p.price, 0));
console.log(products.some(p => p.price < 1000));
console.log(products.map(p => ({
  name: p.name,
  price: p.price
})));
console.log(products.every(p => p.price > 500));
console.log(products.findIndex(p => p.name === "Монитор"));
console.log([...products].sort((a, b) => a.price - b.price));
console.log(products.filter(p => p.inStock).length);
console.log(products.map(p => `${p.name} — ${p.price} сом`));
console.log(products.reduce((max, p) =>
  p.price > max.price ? p : max
));
console.log(
  products
    .filter(p => p.inStock)
    .reduce((sum, p) => sum + p.price, 0)
);

console.log(products.map(p => ({
  ...p,
  price: p.price * 0.9
})));
console.log(products.some(p => p.name === "Клавиатура"));





const students = [
  { name: "Айгуль", grade: 85, active: true },
  { name: "Бек", grade: 42, active: false },
  { name: "Дана", grade: 91, active: true },
  { name: "Эрлан", grade: 67, active: true },
  { name: "Мария", grade: 38, active: false }
];




console.log(students.map(s => s.name));
console.log(students.filter(s => s.grade > 60));
console.log(students.find(s => s.grade < 50));

console.log(
  students.reduce((sum, s) => sum + s.grade, 0) / students.length
);
console.log(students.some(s => s.active === false));
console.log(students.every(s => s.grade > 30));
console.log(students.map(s => `${s.name}: ${s.grade} баллов`));
console.log(students.filter(s => s.active).length);
console.log(students.reduce((max, s) =>
  s.grade > max.grade ? s : max
));

console.log(
  students
    .filter(s => s.active)
    .map(s => s.name)
);

const user = {
  id: 1,
  username: "coder_01",
  address: { city: "Бишкек", street: "Чуй 120" }
};
const {
    username,
    address:{ city },
    country = "Кыргызстан"
} = user

console.log(username);
console.log(city);
console.log(country);


const combinedArray = [0, ...[1, 2, 3], ...[4, 5, 6]];
console.log(combinedArray);
const userCopy = { ...user, username: "coder_02" };
console.log(userCopy.username);
console.log(user.username);
function average(...numbers) {
  return numbers.reduce((sum, num) => sum + num, 0) / numbers.length;
}

console.log(average(10, 20, 30));
console.log(average(5, 15, 25, 35));    



const settings = { theme: "dark", fontSize: 16, notifications: true };

const JSONstring = JSON.stringify(settings);
console.log(JSONstring);
const ParsedSettings = JSON.parse(JSONstring);
console.log(ParsedSettings.theme);



localStorage.setItem("settings", JSON.stringify(settings));
const savedSettingsString = localStorage.getItem("settings");
const parsedFromStorage = JSON.parse(savedSettingsString);
console.log(parsedFromStorage)



localStorage.setItem("settings", JSON.stringify(settings));
console.log(parsedFromStorage);
console.log(parsedFromStorage.fontSize); 