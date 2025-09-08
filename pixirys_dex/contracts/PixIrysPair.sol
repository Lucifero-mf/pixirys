/ SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract PixIrysPair {
    ERC20 public token0;
    ERC20 public token1;
    uint112 private reserve0;
    uint112 private reserve1;
    string public name = "PixIrys LP";
    string public symbol = "PILP";

    mapping(address => uint) public balanceOf;

    function mint(address to) external returns (uint liquidity) {
        // simplistic: mint proportional to sum
        liquidity = 1;
        balanceOf[to] += liquidity;
    }
}