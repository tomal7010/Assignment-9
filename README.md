# Assignment 9 - Bill Management website

This is a live web application developed for Assignment 9. You can visit the deployed site here:  
🔗 **[Live Website](https://my-assignment9.web.app/)**

## 📌 Features

- View, and manage bills
- Without SingUp cannot go other page just stay Home or click any button go to login page
- When SingUp Unlock all feature
- Update Your Profile
- Responsive and modern UI
- Built with React + Vite for fast performance
- Hosted on Firebase

## 🖼️ Image Gallery

Below are some of the images used in this project:

<img src="./src/assets/homedefault.PNG" alt="Default Homepage" width="500"/>
<img src="./src/assets/homedelogin.PNG" alt="Login Homepage" width="500"/>
<img src="./src/assets/Login.PNG" alt="Login " width="500"/>
<img src="./src/assets/register.PNG" alt="Register " width="500"/>
<img src="./src/assets/Bill page.PNG" alt="Bill page " width="500"/>
<img src="./src/assets/Bill details.PNG" alt="Bill details" width="500"/>
<img src="./src/assets/Profile.PNG" alt="Profile" width="500"/>
<img src="./src/assets/Update profile.PNG" alt="Update Profile" width="500"/>

## 🧰 Technologies Used
-React
-Vite
-Firebase Hosting
-DaisyUI
-Tailwind CSS
-Firebase

## 🛠️ Installation & Setup Instructions
- 1st select folder
- Vite + Vue project run:
  npm create vite@latest my-assignment9 -- --template react
- Select Code folder Open VS Code :
  cd-my-assignment9
- Install Vite :
  npm install
-Code folder Open in VS Code:
  code .
-Tailwind CSS & DaisyUI install:
 npm install tailwindcss @tailwindcss/vite
 npm i -D daisyui@latest
-DaisyUI & Tailwind import index.css file:
 @import "tailwindcss";
 @plugin "daisyui";
-vite.config.js import:
 import tailwindcss from '@tailwindcss/vite':
 plugins: [react(),  tailwindcss()]
-Install React Router:
 npm i react-router
-Server Run:
 npm run dev
Open http://localhost:5173 in Chrome browser.

## 🚀 Deployment
This app is deployed using Firebase Hosting. To deploy:
npm run build
firebase deploy
## Make sure Firebase CLI is installed and initialized in project.