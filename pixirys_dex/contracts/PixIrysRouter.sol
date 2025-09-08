/ SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "./IWIRYS.sol";
import "./PixIrysFactory.sol";
import "./PixIrysPair.sol";

contract PixIrysRouter {
    address public immutable factory;
    address public immutable WIRYS;

    constructor(address _factory, address _WIRYS) {
        factory = _factory;
        WIRYS = _WIRYS;
    }

    function addLiquidity(
        address tokenA,
        address tokenB,
        uint amountADesired,
        uint amountBDesired,
        uint amountAMin,
        uint amountBMin,
        address to,
        uint deadline
    ) external returns (uint amountA, uint amountB, uint liquidity) {
        require(block.timestamp <= deadline, "Router: EXPIRED");
        if (PixIrysFactory(factory).getPair(tokenA, tokenB) == address(0)) {
            PixIrysFactory(factory).createPair(tokenA, tokenB);
        }
        address pair = PixIrysFactory(factory).getPair(tokenA, tokenB);
        IERC20(tokenA).transferFrom(msg.sender, pair, amountADesired);
        IERC20(tokenB).transferFrom(msg.sender, pair, amountBDesired);
        liquidity = PixIrysPair(pair).mint(to);
        return (amountADesired, amountBDesired, liquidity);
    }

    function addLiquidityETH(
        address token,
        uint amountTokenDesired,
        uint amountTokenMin,
        uint amountETHMin,
        address to,
        uint deadline
    ) external payable returns (uint amountToken, uint amountETH, uint liquidity) {
        require(block.timestamp <= deadline, "Router: EXPIRED");
        if (PixIrysFactory(factory).getPair(token, WIRYS) == address(0)) {
            PixIrysFactory(factory).createPair(token, WIRYS);
        }
        address pair = PixIrysFactory(factory).getPair(token, WIRYS);
        IERC20(token).transferFrom(msg.sender, pair, amountTokenDesired);
        IWIRYS(WIRYS).deposit{value: msg.value}();
        IWIRYS(WIRYS).transfer(pair, msg.value);
        liquidity = PixIrysPair(pair).mint(to);
        return (amountTokenDesired, msg.value, liquidity);
    }

    receive() external payable {}
}