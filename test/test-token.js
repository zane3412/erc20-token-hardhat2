const hre = require("hardhat");

async function main() {
    const { ethers } = hre;

    // 获取本地账户
    const [owner, addr1, addr2] = await ethers.getSigners();
    console.log("Owner:", owner.address);
    console.log("Addr1:", addr1.address);

    // 连接已部署的合约（替换成你的合约地址）
    const tokenAddress = "0x0B09F78CbbB4b6AA82ede42478aAb37411F5fA94";
    const Token = await ethers.getContractFactory("MyToken");
    const token = Token.attach(tokenAddress);

    // 查询余额
    let ownerBalance = await token.balanceOf(owner.address);
    console.log("Owner balance:", ethers.formatUnits(ownerBalance, 18));

    // 转账 100 个代币给 addr1
    const transferAmount = ethers.parseUnits("100", 18);
    const tx = await token.transfer(addr1.address, transferAmount);
    await tx.wait();
    console.log("Transferred 100 tokens to addr1");

    // 查询 addr1 余额
    let addr1Balance = await token.balanceOf(addr1.address);
    console.log("Addr1 balance:", ethers.formatUnits(addr1Balance, 18));

    // 授权 addr2 花费 50 代币
    const approveAmount = ethers.parseUnits("50", 18);
    const approveTx = await token.approve(addr2.address, approveAmount);
    await approveTx.wait();
    console.log("Approved 50 tokens for addr2");

    // addr2 用 transferFrom 转账 30 个代币给自己
    const tokenAddr2 = token.connect(addr2);
    const transferFromTx = await tokenAddr2.transferFrom(owner.address, addr2.address, ethers.parseUnits("30", 18));
    await transferFromTx.wait();
    console.log("Addr2 used transferFrom to take 30 tokens from owner");

    //批量增发代币
    const batchAddresses = [addr1.address, addr2.address];
    const batchAmount = ethers.parseUnits("10", 18);
    for (let a of batchAddresses) {
        await (await token.mint(a, batchAmount)).wait();
        console.log(`Minted 10 tokens to ${a}`);
    }

    // 查询最终余额
    ownerBalance = await token.balanceOf(owner.address);
    addr2Balance = await token.balanceOf(addr2.address);
    console.log("Owner balance:", ethers.formatUnits(ownerBalance, 18));
    console.log("Addr2 balance:", ethers.formatUnits(addr2Balance, 18));
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
