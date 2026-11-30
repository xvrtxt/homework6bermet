
const numbers = [ 1, 2, 3, 4, 5];
numbers.push(6);
console.log(numbers);

numbers.shift();
console.log(numbers);

const even = numbers.filter(num => num % 2 === 0);
console.log(even);

const newNum = [ 4, 5, 6, 9, 3];
const newArray = newNum.map(num => num * 5);
console.log(newArray);

const allNumbers = numbers.concat(newNum);

const average = allNumbers.reduce((sum, num) => sum + num, 0) / allNumbers.length;

console.log(allNumbers);
console.log(average);

const sort = allNumbers.sort((a, b) =>{
    return a - b;
})
console.log(allNumbers);



// - Создайте массив строк в формате: "Michael Jackson is a singer".
// - Найдите самого старшего и самого младшего знаменитостей и вычислите разницу в возрасте между ними.




const favorites = [
    {
        name: "Billie Eilish",
        age: 24,
        role: "Singer"
    },
    {
        name: "Cristiano Ronaldo",
        age: 41,
        role: "Football Player"
    },
    {
        name: "Elon Musk",
        age: 55,
        role: "Entrepreneur"
    },
    {
        name: "Leonardo DiCaprio",
        age: 52,
        role: "Actor"
    },
    {
        name: "J.K. Rowling",
        age: 61,
        role: "Writer"
    },
    {
        name: "Gordon Ramsay",
        age: 60,
        role: "Chef"
    },
    {
        name: "Bella Hadid",
        age: 30,
        role: "Model"
    },
    {
        name: "Guido van Rossum",
        age: 70,
        role: "Programmer"
    },
    {
        name: "Christopher Nolan",
        age: 56,
        role: "Film Director"
    },
    {
        name: "Jennifer Doudna",
        age: 62,
        role: "Scientist"
    }
];
const nameFav = favorites.map((element)=>{
    return element.name;
});
console.log(nameFav);

const roles = favorites.map(person =>
    `${person.name} is a ${person.role}`
);
console.log(roles);

const oldest = favorites.reduce((a, b) =>
    a.age > b.age ? a : b
);
console.log(oldest);

const youngest = favorites.reduce((a, b) =>
    a.age < b.age ? a : b
);
console.log(youngest);


const difference = oldest.age - youngest.age;
console.log(difference);



const filtered = favorites.filter((element)=>{
   return element.age >=20;
});
console.log(filtered);

const some = favorites.some((element)=>{
   return element.age < 18;
});
console.log(some);