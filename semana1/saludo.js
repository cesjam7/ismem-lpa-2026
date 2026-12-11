const readline = require('node:readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});
rl.question(`Ingresa tu nombre completo: `, nombrecompleto => {
  
  rl.question(`Ingresa tu apellido: `, apellido => {

    rl.question(`Ingresa tu edad: `, edad => {

      rl.question(`Ingresa tu telefono: `, telefono => {

        console.log("Soy " + nombre + " " + apellido +
          " y tengo " + edad + " años y mi celular es " +
          telefono);

        rl.close();
      });
    });
  });

});