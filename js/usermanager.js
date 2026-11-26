const users = [
  { id: 1, name: "Amit", age: 22, active: true },
  { id: 2, name: "Priya", age: 25, active: false },
  { id: 3, name: "Rahul", age: 19, active: true },
  { id: 4, name: "Sneha", age: 28, active: true },
  { id: 5, name: "Neha", age: 17, active: false }
];

function getActiveUsers(users){
    if(!Array.isArray(users)) return [];
    return users.filter((user)=> user.active === true);
}

function getUserNames(users){
    const result = users.map((user)=> user.name);
    return result;
}

function getAdults(users){
    const result = users.filter((user)=> user.age >= 18)
    return result.map((res)=> res.name );
}

function getAverageAge(users){
    if(!Array.isArray(users)) return 0;
    let totalUser = 0;
    const averageSum = users.reduce((acc,user)=>{
    totalUser++;   
    return    acc + user.age }  , 0);
    return averageSum/totalUser;
}


getUserNames(users);
// ["Amit", "Priya", "Rahul", "Sneha", "Neha"]

getActiveUsers(users);
// Amit, Rahul, Sneha

getAdults(users);
// Amit, Priya, Rahul, Sneha

getAverageAge(users);
// 22.2

console.log(getAdults(users))
console.log(getAverageAge(users))
console.log(getUserNames(users))
console.log(getActiveUsers(users))