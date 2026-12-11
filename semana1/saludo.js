const readline = require('node:readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});
rl.question(`Ingresa tu nombre: `, nombre => {
  
  rl.question(`Ingresa tu apellido: `, apellido => {

    rl.question(`Ingresa tu edad: `, edad => {
      
      console.log("Soy " + nombre + " " + apellido +
        " y tengo " + edad + " años.");

      rl.close();
    });
  });

});