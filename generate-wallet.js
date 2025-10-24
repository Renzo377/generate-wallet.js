const { Wallet } = require("ethers");
const fs = require("fs");

async function main() {
  const wallet = Wallet.createRandom();
  console.log("Dirección pública:", wallet.address);
  console.log("Clave privada:", wallet.privateKey);
  fs.writeFileSync(".env", `PRIVATE_KEY=${wallet.privateKey}\n`);
  console.log("Clave guardada en .env");
}

main();
