🐾 Paws \& Tails Adoption Center 🌸

A beautiful, decentralized pet adoption application built on the Ethereum blockchain. This dApp allows users to browse available pets and adopt them directly through their MetaMask wallet, with all adoption records stored securely on the blockchain.



https://via.placeholder.com/800x400/FFD1DC/000000?text=Pet+Adoption+dApp



✨ Features

🏠 Blockchain-Powered Adoptions - Secure, transparent pet adoption records



💖 Beautiful UI/UX - Pastel-colored, aesthetic interface with cute animations



🐾 Multiple Pet Types - Support for dogs, cats, rabbits, birds, and more



🔗 MetaMask Integration - Seamless wallet connection and transactions



📊 Real-time Stats - Live counters for total, adopted, and available pets



🎉 Celebration Effects - Confetti animation when adopting a pet



📱 Responsive Design - Works perfectly on desktop and mobile devices



🌈 Custom Cursors - Adorable emoji-based cursors for different interactions



🛠️ Technologies Used

Smart Contract

Solidity ^0.8.20



Ethereum (Sepolia Testnet)



Remix IDE for deployment



Frontend

HTML5 - Semantic structure



CSS3 - Modern styling with CSS Grid and Flexbox



JavaScript ES6+ - Interactive functionality



Ethers.js ^5.7.2 - Blockchain interaction



Google Fonts - Poppins and Comic Neue



📋 Prerequisites

Before you begin, ensure you have:



MetaMask browser extension installed



Sepolia testnet ETH (get some from Sepolia Faucet)



A modern web browser (Chrome, Firefox, Brave recommended)



Basic understanding of Ethereum and dApps



🚀 Quick Start

1\. Get Sepolia Test ETH

Install MetaMask and create a wallet



Switch to Sepolia Test Network in MetaMask



Visit Alchemy Sepolia Faucet



Enter your wallet address and request test ETH



2\. Access the dApp

bash

\# Clone the repository

git clone https://github.com/your-username/pet-adoption-dapp.git



\# Navigate to project directory

cd pet-adoption-dapp



\# Open in your browser

open index.html

Or simply open the index.html file in your web browser.



3\. Connect Your Wallet

Click the "🔗 Connect MetaMask" button



Approve the connection request in MetaMask



Select the Sepolia network if prompted



4\. Adopt a Pet! 🎉

Browse available pets in the main grid



Click "Adopt Me!" on your chosen pet



Confirm the transaction in MetaMask



Wait for confirmation and celebrate! 🎊



📁 Project Structure

text

pet-adoption-dapp/

├── index.html          # Main HTML file

├── style.css           # Styles and animations

├── script.js           # JavaScript functionality

├── README.md           # This file

└── screenshots/        # Project screenshots

&nbsp;   ├── connected.png

&nbsp;   ├── adoption.png

&nbsp;   └── celebration.png

🔧 Smart Contract Details

Contract Address

text

0x6dB927854Ccb09E242B442c16feC2047B883892d

Contract Functions

solidity

// Read functions

getPetDetails(uint petId) → (name, species, owner)

getAvailablePets() → uint\[] availablePetIds

getPetOwner(uint petId) → address owner



// Write functions

adoptPet(uint petId) - Adopt a specific pet

addPet(string name, string species) - Add new pet (owner only)

ABI

json

\[

&nbsp;   "function adoptPet(uint256 petId) public",

&nbsp;   "function getPetOwner(uint256 petId) public view returns (address)",

&nbsp;   "function getAvailablePets() public view returns (uint256\[])",

&nbsp;   "function addPet(string memory name, string memory species) public",

&nbsp;   "function getPetDetails(uint256 petId) public view returns (string memory, string memory, address)",

&nbsp;   "function pets(uint256) public view returns (string memory name, string memory species, address owner)",

&nbsp;   "function contractOwner() public view returns (address)",

&nbsp;   "event PetAdopted(uint256 indexed petId, address indexed owner)"

]

🎨 UI/UX Features

Design System

Color Palette: Pastel pinks, blues, lavenders, and greens



Typography: Poppins for body, Comic Neue for headings



Icons: Extensive use of emojis for visual appeal



Animations: Smooth transitions and hover effects



Interactive Elements

🐾 Pet Cards: Glassmorphism design with gradient borders



👆 Custom Cursors: Context-aware emoji cursors



💫 Loading States: Animated loading indicators



🎊 Confetti: Celebration animation on successful adoption



🔔 Notifications: Toast messages for user feedback



Responsive Breakpoints

Desktop: 1200px+



Tablet: 768px - 1199px



Mobile: 320px - 767px



🐕 Pet Types \& Emojis

The dApp automatically assigns cute emojis based on pet species:



Species	Emoji	Example Names

Dog	🐕	Bella, Max, Cooper

Cat	🐈	Luna, Whiskers, Oliver

Rabbit	🐇	Charlie, Snowball, Cocoa

Bird	🐦	Lucy, Sunny, Sky

Fish	🐠	Bubbles, Goldie, Nemo

Hamster	🐹	Peanut, Hazel, Cinnamon

Turtle	🐢	Sheldon, Speedy, Tuck

Default	🐾	Any other species

🔄 Workflow

User Journey

Connect Wallet → User connects MetaMask to dApp



Browse Pets → View all available pets with details



Select Pet → Choose a pet to adopt



Confirm Adoption → Sign transaction in MetaMask



Celebrate → Confetti animation and success message



Update UI → Pet moves from available to adopted



Transaction Flow















🛡️ Security Features

Input Validation - All user inputs are validated



Transaction Confirmation - Users must confirm each adoption



Owner Verification - Only contract owner can add new pets



Error Handling - Comprehensive error messages and fallbacks



🐛 Troubleshooting

Common Issues

❌ MetaMask Not Detected



Ensure MetaMask is installed and unlocked



Refresh the page after installing MetaMask



❌ Wrong Network



Switch to Sepolia Test Network in MetaMask



Check that you're not on Mainnet



❌ Transaction Failed



Verify you have sufficient Sepolia ETH for gas



Check if pet is still available (might be adopted by someone else)



❌ No Pets Showing



Contract might not have pets added



Try refreshing the page



Check browser console for errors



Debugging Tips

Open Browser Console (F12) to see detailed error messages



Check MetaMask for pending transactions



Verify Network is set to Sepolia Testnet



Clear Cache and hard refresh (Ctrl+F5)



🌐 Deployment

Local Development

Simply open index.html in a web browser. For best results, use a local server:



bash

\# Using Python 3

python -m http.server 8000



\# Using Node.js

npx http-server



\# Using PHP

php -S localhost:8000

Production Deployment

The dApp can be deployed to any static hosting service:



Netlify: Drag and drop the folder



Vercel: Connect your GitHub repository



IPFS: For fully decentralized hosting



GitHub Pages: Free hosting for open source projects



📸 Screenshots

Connection	Adoption	Celebration

https://via.placeholder.com/300x200/AEC6CF/000000?text=Wallet+Connected	https://via.placeholder.com/300x200/B5EAD7/000000?text=Adopt+Pet	https://via.placeholder.com/300x200/FFD1DC/000000?text=Confetti

🔮 Future Enhancements

Pet Profiles - Detailed pet information and images



Adoption History - Track previous adoptions



Favorite Pets - Save pets for later consideration



Search \& Filter - Find pets by species, age, etc.



Multi-language Support - Internationalization



Dark Mode - Alternative color scheme



Pet Stories - Success stories from adopted pets



Mobile App - React Native or Flutter version



🤝 Contributing

We welcome contributions! Please feel free to submit issues, feature requests, or pull requests.



Development Setup

Fork the repository



Create a feature branch: git checkout -b feature/amazing-feature



Commit your changes: git commit -m 'Add amazing feature'



Push to the branch: git push origin feature/amazing-feature



Open a pull request



Code Style

Use consistent indentation (2 spaces)



Follow semantic HTML5 standards



Use descriptive variable and function names



Comment complex logic sections



📄 License

This project is licensed under the MIT License - see the LICENSE file for details.



🙏 Acknowledgments

Ethereum Foundation for the amazing blockchain technology



MetaMask for seamless wallet integration



Sepolia Testnet for reliable testing environment



Remix IDE for smart contract development



Google Fonts for beautiful typography



You for checking out this project! 💖



📞 Support

If you need help or have questions:



Create an Issue on GitHub



Check Documentation in this README



Community Discord (if available)



🐾 Happy Adopting!

Thank you for using Paws \& Tails Adoption Center! We hope you find your perfect furry friend and enjoy the magical experience of blockchain-powered pet adoption.



Remember: Adopt, don't shop! 🏠💕



<div align="center">

Made with 💖 for our furry friends



Contract Address: 0x6dB927854Ccb09E242B442c16feC2047B883892d



</div>

