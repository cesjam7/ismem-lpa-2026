const readline = require('node:readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});
rl.question(`Como te llamas?: `, name => {
  console.log("Hola " + name);
  rl.close();
});