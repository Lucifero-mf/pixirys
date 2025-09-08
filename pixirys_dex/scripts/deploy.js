async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying with", deployer.address);

  const WIRYS = await ethers.getContractFactory("WIRYS");
  const wirys = await WIRYS.deploy();
  await wirys.deployed();
  console.log("WIRYS deployed at", wirys.address);

  const Factory = await ethers.getContractFactory("PixIrysFactory");
  const factory = await Factory.deploy();
  await factory.deployed();
  console.log("Factory deployed at", factory.address);

  const Router = await ethers.getContractFactory("PixIrysRouter");
  const router = await Router.deploy(factory.address, wirys.address);
  await router.deployed();
  console.log("Router deployed at", router.address);
}

main().catch((error) => { console.error(error); process.exitCode = 1; });