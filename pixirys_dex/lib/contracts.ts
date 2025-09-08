import routerJson from '../abis/Router.json'
import erc20Json from '../abis/ERC20.json'
export const PIX_ADDRESS = '0xB45ac9B469f7D1aDFa2ECb5E3707f1Aca9C0166B'
export const WIRYS_ADDRESS = '0x1C29C7165Cce9Cf9447BF572A5e80B32eAA014B9'
export const ROUTER_ADDRESS = '0x5f34643Cf57Cf22850458fEA1b10DC438D7Ce0f4'
export const FACTORY_ADDRESS = '0xB2070c7B551779A67Cf820eDDB5045a2cdAabeCd'

import { ethers } from 'ethers'
export function getRouterContract(signerOrProvider:any) {
  return new ethers.Contract(ROUTER_ADDRESS, routerJson.abi, signerOrProvider)
}
export function getERC20(address:string, signerOrProvider:any) {
  return new ethers.Contract(address, erc20Json.abi, signerOrProvider)
}