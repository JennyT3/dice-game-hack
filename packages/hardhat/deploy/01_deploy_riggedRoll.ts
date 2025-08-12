import { HardhatRuntimeEnvironment } from "hardhat/types";
import { DeployFunction } from "hardhat-deploy/types";
import { Contract } from "ethers";

const deployRiggedRoll: DeployFunction = async function (hre: HardhatRuntimeEnvironment) {
  const { deployer } = await hre.getNamedAccounts();
  const { deploy } = hre.deployments;

  // Obtener la dirección del contrato DiceGame
  const diceGame = await hre.ethers.getContract<Contract>("DiceGame", deployer);
  const diceGameAddress = await diceGame.getAddress();

  console.log("Deploying RiggedRoll...");

  // Tu dirección como owner
  const yourAddress = "0x7fB27b3ba4D23930235CED9cCB7cE80facC09Ad7";

  await deploy("RiggedRoll", {
    from: deployer,
    args: [diceGameAddress],
    log: true,
    autoMine: true,
  });

  const riggedRoll = await hre.ethers.getContract<Contract>("RiggedRoll", deployer);
  console.log("RiggedRoll deployed to:", await riggedRoll.getAddress());

  // Transferir ownership a tu dirección
  const transferTx = await riggedRoll.transferOwnership(yourAddress);
  await transferTx.wait();
  console.log("Ownership transferred to:", yourAddress);
};

export default deployRiggedRoll;

deployRiggedRoll.tags = ["RiggedRoll"];
