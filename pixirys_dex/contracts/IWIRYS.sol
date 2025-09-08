/ SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

interface IWIRYS {
    function deposit() external payable;
    function withdraw(uint) external;
    function transfer(address to, uint value) external returns (bool);
}