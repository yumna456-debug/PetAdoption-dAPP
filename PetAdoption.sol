// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract PetAdoption {
    struct Pet {
        string name;
        string species;
        address owner;
    }

    Pet[] public pets;

    address public contractOwner;

    constructor() {
        contractOwner = msg.sender;
    }

    modifier onlyOwner() {
        require(msg.sender == contractOwner, "Not contract owner");
        _;
    }

    function addPet(string memory name, string memory species) public onlyOwner {
        pets.push(Pet(name, species, address(0)));
    }

    function adoptPet(uint petId) public {
        require(petId < pets.length, "Pet does not exist");
        require(pets[petId].owner == address(0), "Pet already adopted");
        pets[petId].owner = msg.sender;
    }

    function getPetOwner(uint petId) public view returns (address) {
        require(petId < pets.length, "Pet does not exist");
        return pets[petId].owner;
    }

    function getAvailablePets() public view returns (uint[] memory) {
        uint count = 0;
        for(uint i = 0; i < pets.length; i++){
            if(pets[i].owner == address(0)){
                count++;
            }
        }
        uint[] memory available = new uint[](count);
        uint index = 0;
        for(uint i = 0; i < pets.length; i++){
            if(pets[i].owner == address(0)){
                available[index] = i;
                index++;
            }
        }
        return available;
    }

    function getPetDetails(uint petId) public view returns (string memory, string memory, address) {
        require(petId < pets.length, "Pet does not exist");
        Pet memory p = pets[petId];
        return (p.name, p.species, p.owner);
    }
}