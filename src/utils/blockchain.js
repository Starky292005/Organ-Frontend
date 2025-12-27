import Web3 from "web3";
import ContractABI from "../contracts/OrganDonation.json";
// 👆 this should be your contract ABI (JSON) file,
// we’ll place it later inside src/contracts/

// ⚡ Replace with your deployed contract address
const CONTRACT_ADDRESS = "0xYourContractAddressHere";

let web3;
let contract;
let accounts = [];

export const initWeb3 = async () => {
    if (window.ethereum) {
        web3 = new Web3(window.ethereum);
        try {
            // Request account access
            accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
            contract = new web3.eth.Contract(ContractABI, CONTRACT_ADDRESS);
            return { web3, contract, accounts };
        } catch (error) {
            console.error("User denied account access", error);
        }
    } else {
        console.error("Non-Ethereum browser detected. Install MetaMask!");
    }
};

// Example: Register a Donor
export const registerDonor = async (name, age, organ) => {
    if (!contract || accounts.length === 0) {
        await initWeb3();
    }
    return contract.methods
        .registerDonor(name, age, organ)
        .send({ from: accounts[0] });
};

// Example: Register a Recipient
export const registerRecipient = async (name, age, organ) => {
    if (!contract || accounts.length === 0) {
        await initWeb3();
    }
    return contract.methods
        .registerRecipient(name, age, organ)
        .send({ from: accounts[0] });
};

// Example: Get All Donors
export const getDonors = async () => {
    if (!contract) await initWeb3();
    return contract.methods.getAllDonors().call();
};

// Example: Get All Recipients
export const getRecipients = async () => {
    if (!contract) await initWeb3();
    return contract.methods.getAllRecipients().call();
};
