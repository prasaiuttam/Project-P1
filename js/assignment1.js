const getInputFromUser = require("readline");

const users = [
  { name: "ram", role: "admin" },
  { name: "shyam", role: "editor" },
  { name: "mohan", role: "viewer" },
  { name: "sita", role: "admin" },
  { name: "gita", role: "editor" },
];

const rl = getInputFromUser.createInterface({
        input: process.stdin,
        output: process.stdout
});


// arrow function to find user

// function getUserRole(inputName)
// {
    //  return users.find(user=>user.name===inputName.toLowerCase());
// }


const getUserRole = (inputName) =>  
{
       return users.find(user => user.name === inputName.toLowerCase());
};

rl.question("Enter username: ", (inputName) => 
{
        const result = getUserRole(inputName);
        result ? console.log(`User found Role: ${result.role}`) : console.log("User not found");
        rl.close();
});