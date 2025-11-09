// Contract configuration
const contractAddress = "0x6dB927854Ccb09E242B442c16feC2047B883892d";
const abi = [
    "function adoptPet(uint256 petId) public",
    "function getPetOwner(uint256 petId) public view returns (address)",
    "function getAvailablePets() public view returns (uint256[])",
    "function addPet(string memory name, string memory species) public",
    "function getPetDetails(uint256 petId) public view returns (string memory, string memory, address)",
    "function pets(uint256) public view returns (string memory name, string memory species, address owner)",
    "function contractOwner() public view returns (address)",
    "event PetAdopted(uint256 indexed petId, address indexed owner)"
];

// Global variables
let provider, signer, contract, userAddress;

// Pet emojis mapping
const petEmojis = {
    "Dog": "🐕",
    "Cat": "🐈",
    "Rabbit": "🐇",
    "Bird": "🐦",
    "Fish": "🐠",
    "Hamster": "🐹",
    "Turtle": "🐢",
    "default": "🐾"
};

// DOM Elements
const connectBtn = document.getElementById('connect');
const walletStatus = document.getElementById('walletStatus');
const statusDot = document.querySelector('.status-dot');
const petsGrid = document.getElementById('petsGrid');
const totalPetsEl = document.getElementById('totalPets');
const adoptedPetsEl = document.getElementById('adoptedPets');
const availablePetsEl = document.getElementById('availablePets');
const confettiContainer = document.getElementById('confetti');

// Initialize the app
async function initApp() {
    if (window.ethereum) {
        try {
            // Check if already connected
            const accounts = await window.ethereum.request({ method: 'eth_accounts' });
            if (accounts.length > 0) {
                await connectWallet();
            }
        } catch (error) {
            console.error("Error initializing app:", error);
        }
    }
}

// Connect wallet function
async function connectWallet() {
    try {
        if (!window.ethereum) {
            showNotification('Please install MetaMask!', 'error');
            return;
        }

        connectBtn.innerHTML = '<span class="loading"></span> Connecting...';
        
        // Request account access
        await window.ethereum.request({ method: 'eth_requestAccounts' });
        
        // Set up ethers
        provider = new ethers.providers.Web3Provider(window.ethereum);
        signer = provider.getSigner();
        contract = new ethers.Contract(contractAddress, abi, signer);
        
        // Get user address
        userAddress = await signer.getAddress();
        
        // Update UI
        connectBtn.style.display = 'none';
        walletStatus.innerHTML = `
            <span class="status-dot connected"></span>
            Connected: ${userAddress.slice(0, 6)}...${userAddress.slice(-4)}
        `;
        
        // Load pets
        await loadPets();
        
        showNotification('Wallet connected successfully! 🎉', 'success');
        
        // Listen for account changes
        window.ethereum.on('accountsChanged', handleAccountsChanged);
        
    } catch (error) {
        console.error("Error connecting wallet:", error);
        connectBtn.innerHTML = '<span class="btn-emoji">🔗</span> Connect MetaMask';
        showNotification('Failed to connect wallet', 'error');
    }
}

// Handle account changes
function handleAccountsChanged(accounts) {
    if (accounts.length === 0) {
        // User disconnected their wallet
        location.reload();
    } else {
        // User switched accounts
        userAddress = accounts[0];
        walletStatus.innerHTML = `
            <span class="status-dot connected"></span>
            Connected: ${userAddress.slice(0, 6)}...${userAddress.slice(-4)}
        `;
        loadPets();
    }
}

// Load pets from contract
async function loadPets() {
    try {
        petsGrid.innerHTML = '<div class="loading-pets">Loading pets... 🐾</div>';
        
        const availablePets = await contract.getAvailablePets();
        let totalPetCount = 0;
        let adoptedCount = 0;
        
        // We'll assume there are pets with IDs from 0 to some number
        // In a real app, you might want to track the total pet count differently
        const maxCheck = 20; // Check up to 20 pets
        
        petsGrid.innerHTML = '';
        
        for (let i = 0; i < maxCheck; i++) {
            try {
                const petDetails = await contract.getPetDetails(i);
                const [name, species, owner] = petDetails;
                
                if (name) { // If pet exists
                    totalPetCount++;
                    const isAdopted = owner !== ethers.constants.AddressZero;
                    if (isAdopted) adoptedCount++;
                    
                    if (!isAdopted) { // Only show available pets
                        createPetCard(i, name, species, owner);
                    }
                }
            } catch (error) {
                // Pet probably doesn't exist, continue
                break;
            }
        }
        
        // Update stats
        totalPetsEl.textContent = totalPetCount;
        adoptedPetsEl.textContent = adoptedCount;
        availablePetsEl.textContent = availablePets.length;
        
        if (availablePets.length === 0) {
            petsGrid.innerHTML = `
                <div class="no-pets">
                    <div style="font-size: 4rem; margin-bottom: 20px;">🏠</div>
                    <h3>All pets have found loving homes! 💖</h3>
                    <p>Check back later for new arrivals</p>
                </div>
            `;
        }
        
    } catch (error) {
        console.error("Error loading pets:", error);
        petsGrid.innerHTML = '<div class="error">Error loading pets 😿</div>';
    }
}

// Create pet card element
function createPetCard(id, name, species, owner) {
    const petCard = document.createElement('div');
    petCard.className = 'pet-card';
    
    const emoji = petEmojis[species] || petEmojis.default;
    const isAdopted = owner !== ethers.constants.AddressZero;
    
    petCard.innerHTML = `
        <span class="pet-emoji">${emoji}</span>
        <h3 class="pet-name">${name}</h3>
        <p class="pet-species">${species}</p>
        <div class="status-badge status-available">Available 💖</div>
        <button class="adopt-btn" onclick="adoptPet(${id})">
            <span>Adopt Me!</span>
            <span>🏠</span>
        </button>
    `;
    
    petsGrid.appendChild(petCard);
}

// Adopt pet function
async function adoptPet(petId) {
    try {
        const adoptBtn = event.target.closest('.adopt-btn');
        const originalText = adoptBtn.innerHTML;
        
        adoptBtn.innerHTML = '<span class="loading"></span> Adopting...';
        adoptBtn.disabled = true;
        
        const tx = await contract.adoptPet(petId);
        
        showNotification('Adoption in progress... 🐾', 'info');
        
        await tx.wait();
        
        // Celebration!
        createConfetti();
        showNotification(`Congratulations! You adopted a new friend! 🎉`, 'success');
        
        // Reload pets
        await loadPets();
        
    } catch (error) {
        console.error("Error adopting pet:", error);
        
        if (error.code === 4001) {
            showNotification('Adoption cancelled', 'error');
        } else {
            showNotification('Adoption failed 😿', 'error');
        }
        
        // Reset button
        const adoptBtn = event.target.closest('.adopt-btn');
        adoptBtn.innerHTML = originalText;
        adoptBtn.disabled = false;
    }
}

// Create confetti effect
function createConfetti() {
    confettiContainer.innerHTML = '';
    
    for (let i = 0; i < 9; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        piece.style.backgroundColor = getRandomPastelColor();
        piece.style.left = `${10 + i * 10}%`;
        confettiContainer.appendChild(piece);
    }
    
    // Remove confetti after animation
    setTimeout(() => {
        confettiContainer.innerHTML = '';
    }, 1000);
}

// Get random pastel color
function getRandomPastelColor() {
    const colors = [
        '#FFD1DC', '#AEC6CF', '#B5EAD7', '#C3B1E1', 
        '#FFFAA0', '#E6E6FA', '#FFB7B2', '#FFDAC1'
    ];
    return colors[Math.floor(Math.random() * colors.length)];
}

// Show notification
function showNotification(message, type) {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add styles for notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 10px;
        color: white;
        font-weight: 500;
        z-index: 1001;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    if (type === 'success') {
        notification.style.background = 'linear-gradient(135deg, #51CF66, #40C057)';
    } else if (type === 'error') {
        notification.style.background = 'linear-gradient(135deg, #FF6B6B, #FA5252)';
    } else {
        notification.style.background = 'linear-gradient(135deg, #4DABF7, #339AF0)';
    }
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 3000);
}

// Add some sample pets (only contract owner can do this)
async function addSamplePets() {
    try {
        const owner = await contract.contractOwner();
        const currentOwner = await signer.getAddress();
        
        if (owner.toLowerCase() === currentOwner.toLowerCase()) {
            const samplePets = [
                { name: "Bella", species: "Dog" },
                { name: "Luna", species: "Cat" },
                { name: "Max", species: "Dog" },
                { name: "Charlie", species: "Rabbit" },
                { name: "Lucy", species: "Bird" },
                { name: "Cooper", species: "Dog" }
            ];
            
            for (let pet of samplePets) {
                try {
                    await contract.addPet(pet.name, pet.species);
                } catch (error) {
                    console.log("Pets may already exist");
                }
            }
            
            showNotification('Sample pets added! 🐾', 'success');
            await loadPets();
        }
    } catch (error) {
        console.error("Error adding sample pets:", error);
    }
}

// Event listeners
connectBtn.addEventListener('click', connectWallet);

// Initialize app when page loads
window.addEventListener('load', initApp);