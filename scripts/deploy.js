const hre = require("hardhat");

async function main() {
    const initialSupply = hre.ethers.parseUnits("1000000", 18); // 100万代币

    const MyToken = await hre.ethers.getContractFactory("MyToken");
    const token = await MyToken.deploy(initialSupply);

    await token.waitForDeployment();

    console.log("MyToken deployed to:", await token.getAddress());

    // ✅ 自动验证合约
    await hre.run("verify:verify", {
        address: await token.getAddress(),
        constructorArguments: [initialSupply],
    });
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
