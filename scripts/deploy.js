const fs = require("fs/promises");
const hre = require("hardhat");

async function main() {
  const Registry = await hre.ethers.getContractFactory("PracticeRegistry");
  const registry = await Registry.deploy();
  await registry.waitForDeployment();

  const deployment = {
    network: hre.network.name,
    contract: "PracticeRegistry",
    address: await registry.getAddress(),
    deployer: (await hre.ethers.getSigners())[0].address
  };

  await fs.mkdir("outputs", { recursive: true });
  await fs.writeFile("outputs/deployment.json", JSON.stringify(deployment, null, 2) + "\n");
  console.log(`Deployed PracticeRegistry to ${deployment.address}`);
  console.log(`Saved: outputs/deployment.json`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
