# sigas_ia Project

## Overview
The `sigas_ia` project is a web application built with React that manages inspection requests. It includes a form for users to submit their requests, along with various fields for client information, inspection type, and file uploads. The project also incorporates Apache Cordova to enable mobile application capabilities, allowing the generation of APK files for Android devices.

## Project Structure
```
sigas_ia
├── src
│   ├── components
│   │   └── PedidoForm.jsx
│   ├── App.jsx
│   ├── index.jsx
│   └── styles
│       └── globals.css
├── public
│   └── index.html
├── cordova
│   ├── config.xml
│   ├── package.json
│   ├── hooks
│   │   └── README.md
│   └── www
│       └── index.html
├── package.json
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites
- Node.js and npm installed on your machine.
- Android SDK installed and properly configured.

### Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   cd sigas_ia
   ```

2. Install project dependencies:
   ```
   npm install
   ```

3. Install Cordova globally:
   ```
   npm install -g cordova
   ```

### Cordova Setup
1. Navigate to the Cordova directory:
   ```
   cd cordova
   ```

2. Initialize a new Cordova project if not already done:
   ```
   cordova create <project-name>
   ```

3. Add the desired platform (e.g., Android):
   ```
   cordova platform add android
   ```

4. Build the project:
   ```
   cordova build android
   ```

5. Generate the APK:
   ```
   cordova run android
   ```
   or for a release APK:
   ```
   cordova build android --release
   ```

### Running the Application
To run the React application in development mode, navigate back to the root directory and use:
```
npm start
```

### Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

### License
This project is licensed under the MIT License. See the LICENSE file for details.