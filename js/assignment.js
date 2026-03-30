

const userInputData = require("readline");

const users = ["ram", "shyam", "mohan", "sita", "gita"];

const rl = userInputData.createInterface(
    {
        input: process.stdin,
        output: process.stdout
    });

// arrow function here
const checkUser = (inputUser) => 
{
    let username = users.includes(inputUser.toLowerCase())
    return  username;
};

rl.question("Enter username: ", (inputUser) => 
    {
      checkUser(inputUser)   ? console.log("User found ") : console.log("User not found ");
     
    rl.close();
});





