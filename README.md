> # 🆕 Upgraded version is now available!
> An upgraded and more modern version with full-stack monorepo, featuring an event-driven, highly scalable architecture using Node.js, React, Redis, MongoDB, and Docker is now available,
 check out [github.com/atulmy/fullstack-event-driven-architecture](https://github.com/atulmy/fullstack-event-driven-architecture)


![Crate](https://raw.githubusercontent.com/atulmy/atulmy.github.io/master/images/crate/hero-with-link.png)

# Crate 👕👖📦

#### Get monthly subscription of trendy clothes and accessories.
- **API** built with Node, GraphQL, Express, Sequelize (MySQL) and JWT Auth
- **WebApp** built with React and Redux along with Server Side Rendering (SSR) / SEO friendly
- **Mobile** (Android and iOS) Native App build with React Native
- Written in ES6+ using Babel + Webpack
- Designed using Adobe Experience Design. Preview it [here](https://xd.adobe.com/view/a662a49f-57e7-4ffd-91bd-080b150b0317/).


## Features
- Modular and easily scalable code structure
- Emphasis on developer experience
- UI components in separate folder which can be swapped for your favorite UI framework easily
- Responsive UI for React Native to support Mobile and Tablet
- GraphQL schema with associations
- Database migration and data seeding
- User authentication using JSON Web Tokens with GraphQL API
- File upload feature with GraphQL
- React storybook demonstrating UI components for web
- Server side rendering
- Multi-package setup and dev scripts for an automated dev experiance


## Useful for
- Developers with basic knowledge on React exploring advance React projects
- Developers learning React Native
- Exploring GraphQL
- Scalable project structure and code
- Starter application for Mobile and Web along with SSR
- Multi-package scripts
- Sample project with combination of all above


## Screenshots and GIFs
Click on image to view fullscreen and zoom

### Desktop
[IMAGE](https://github.com/atulmy/atulmy.github.io/blob/master/images/crate/desktop-all-with-link.png)

![Crate Desktop](https://raw.githubusercontent.com/atulmy/atulmy.github.io/master/images/crate/desktop-all-with-link.png)

### Mobile
[IMAGE](https://github.com/atulmy/atulmy.github.io/blob/master/images/crate/mobile-all-with-link.png) · [GIF](https://github.com/atulmy/atulmy.github.io/blob/master/images/crate/mobile.gif)

![Crate Mobile](https://raw.githubusercontent.com/atulmy/atulmy.github.io/master/images/crate/mobile-all-with-link.png)

### Tablet
[IMAGE](https://github.com/atulmy/atulmy.github.io/blob/master/images/crate/tablet-all-with-link.png) · [GIF](https://github.com/atulmy/atulmy.github.io/blob/master/images/crate/tablet.gif)

![Crate Tablet](https://raw.githubusercontent.com/atulmy/atulmy.github.io/master/images/crate/tablet-all-with-link.png)


## Core Structure
    code
      ├── package.json
      │
      ├── api (api.example.com)
      │   ├── public
      │   ├── src
      │   │   ├── config
      │   │   ├── migrations
      │   │   ├── modules
      │   │   ├── seeders
      │   │   ├── setup
      │   │   └── index.js
      │   │
      │   └── package.json
      │
      ├── mobile (Android, iOS)
      │   ├── assets
      │   ├── src
      │   │   ├── modules
      │   │   ├── setup
      │   │   ├── ui
      │   │   └── index.js
      │   │
      │   └── package.json
      │
      ├── web (example.com)
      │   ├── public
      │   ├── src
      │   │   ├── modules
      │   │   ├── setup
      │   │   ├── ui
      │   │   └── index.js
      │   ├── storybook
      │   │
      │   └── package.json
      │
      ├── .gitignore
      └── README.md


## Setup and Running
- Prerequisites
  - Node
  - MySQL (or Postgres / Sqlite / MSSQL)
- Clone repo `git clone git@github.com:atulmy/crate.git crate`
- Switch to `code` directory `cd code`
- Configurations
  - Modify `/api/src/config/database.json` for database credentials
  - Modify `/api/.env` for PORT (optional)
  - Modify `/web/.env` for PORT / API URL (optional)
  - Modify `/mobile/src/setup/config.json` for API URL (tip: use `ifconfig` to get your local IP address)
- Setup
  - API: Install packages and database setup (migrations and seed) `cd api` and `npm run setup`
  - Webapp: Install packages `cd web` and `npm install`
  - Mobile: 
    1. Install packages `cd mobile` and `npm install`
    2. Install iOS dependencies `cd mobile/ios` `pod install`
- Development
  - Run API `cd api` and `npm start`, browse GraphiQL at http://localhost:8000/
  - Run Webapp `cd web` and `npm start`, browse webapp at http://localhost:3000/
  - Run Mobile `cd mobile` and `npx react-native run-ios` for iOS and `npx react-native run-android` for Android
- Production
  - Run API `cd api` and `npm run start:prod`, creates an optimized build in `build` directory and runs the server
  - Run Webapp `cd web` and `npm run start:prod`, creates an optimized build in `build` directory and runs the server

## Multi-package automation
- New developers are advised to run through the above 'setup and running' process before reading further.
- Optional multi-package automation for faster setup and easier dev environment initiation.
- No need to cd to sub-folders unless working with mobile or running a production build.
- Once Node, MySQL, repo clone and configuration are setup correctly
    - Switch to `code` directory `cd code`
    - Setup
        - Setup API, Webapp and Mobile with a single command `npm run setup`
    - Development
        - Run API and Webapp `npm start`, browse GraphiQL at http://localhost:8000/ and Webapp at http://localhost:8000/
        - Run API alone `npm start:api`, browse GraphiQL at http://localhost:8000/
        - Run Webapp alone `npm start:web`, browse webapp at http://localhost:3000/

## Resources and Inspirations
- ✍️ Opinionated project architecture for Full-Stack JavaScript Applications - [GitHub](https://github.com/atulmy/fullstack-javascript-architecture)
- 🌈 Simple Fullstack GraphQL Application - [GitHub](https://github.com/atulmy/fullstack-graphql)
- 🌐 Universal react application with server side rendering - [GitHub](https://github.com/atulmy/universal-react)
- Container Components - [Medium Post](https://medium.com/@learnreact/container-components-c0e67432e005)
- Zero to GraphQL in 30 Minutes - [YouTube](https://www.youtube.com/watch?v=UBGzsb2UkeY&list=PLkuiMQfg5DujhOSZ1A8kDl0hKV_ICTjp-)
- Building a GraphQL Server [YouTube Playlist](https://www.youtube.com/playlist?list=PLillGF-RfqbYZty73_PHBqKRDnv7ikh68)
- Universal JavaScript Web Applications with React by [Luciano Mammino](https://github.com/lmammino) - [YouTube](https://www.youtube.com/watch?v=0VEwRFP8WtI)
- Building Youtube UI in React Native in 30 Mins - [YouTube](https://www.youtube.com/watch?v=LdKtugH-sb8)
- Building Stellar Mobile UX With React Native - [YouTube](https://www.youtube.com/watch?v=ssXB9RMTpTs)
- Free MySQL hosting https://remotemysql.com


## Why open source a project and not a boilerplate or framework?
- While building a new project with Node, you can basically start scratch, adding libraries and tools as you go on building it further.
- Comparing with any other languague, you usually start with a framework, for example, Laravel (PHP), Django (Python) or Ruby on Rails (Ruby) which includes a ton of features and codebase which you never end up using.
- I've personally found, learning by going through a good project codebase step by step while building your own project helps in ease of understanding and remembering


## Author
- Atul Yadav - [GitHub](https://github.com/atulmy) · [Twitter](https://twitter.com/atulmy)


## Contributors
- Ebou Jobe - [GitHub](https://github.com/ebouJ)
- Nenad Radovanovic - [GitHub](https://github.com/nrcloud) · [Twitter](https://twitter.com/publicshone)
- Nicholas Drew - [GitHub](https://github.com/nickdrew)
- Mateus Abdala - [GitHub](https://github.com/mateusabdala)
- Hossein Nedaee - [GitHub](https://github.com/hosseinnedaee)
- Mohammad Afzal - [GitHub](https://github.com/afzalex)
- [YOUR NAME HERE] - Feel free to contribute to the codebase by resolving any open issues, refactoring, adding new features, writing test cases or any other way to make the project better and helpful to the community. Feel free to fork and send pull requests.


## License
Copyright (c) 2018 Atul Yadav http://github.com/atulmy

The MIT License (http://www.opensource.org/licenses/mit-license.php)

# Eco-Friendly Company Logo

This SVG logo template is designed for eco-friendly companies, featuring:
- **Green color palette** with various shades of green
- **Natural elements**: Tree, water waves, and leaves
- **Modern, clean aesthetic** suitable for digital and print use
- **Sustainability-focused design** that communicates environmental consciousness

## Features

### Design Elements
- **Tree**: Represents growth, nature, and sustainability
- **Water waves**: Symbolizes life, purity, and natural resources
- **Leaves**: Emphasizes organic, natural qualities
- **Earth element**: Reinforces environmental consciousness
- **Green gradients**: Creates depth and visual interest

### Color Palette
- **Primary greens**: #2e7d32, #4caf50, #8bc34a
- **Water blues**: #4a90a4, #5ba3b8
- **Earth tones**: #8d6e63 (tree trunk)
- **Light greens**: #e8f5e8, #c8e6c9 (background)

## Customization Instructions

### 1. Replace Company Name
Open `eco_logo.svg` in a text editor and find this line:
```xml
<text x="200" y="50" font-family="Arial, sans-serif" font-size="24" font-weight="bold" fill="#2e7d32">
  [COMPANY NAME]
</text>
```

Replace `[COMPANY NAME]` with your actual company name.

### 2. Adjust Text Size
If your company name is longer or shorter, you may need to adjust:
- `font-size="24"` - Increase for shorter names, decrease for longer names
- `x="200"` - Adjust horizontal position if needed

### 3. Customize Tagline
Find and modify this line:
```xml
<text x="200" y="70" font-family="Arial, sans-serif" font-size="12" fill="#4caf50" text-anchor="middle">
  Sustainable • Natural • Eco-Friendly
</text>
```

### 4. Color Adjustments
You can modify the color values in the gradient definitions at the top of the file:
- `treeGradient`: Tree foliage colors
- `waterGradient`: Water wave colors
- `leafGradient`: Leaf element colors
- `circleGradient`: Background circle colors

## Usage Guidelines

### Digital Platforms
- **Websites**: Use as-is, SVG scales perfectly
- **Social Media**: Export to PNG at 1080x540px for optimal display
- **Email signatures**: Export to PNG at 200x100px

### Print Applications
- **Business cards**: Export to PNG at 300 DPI, 2x1 inch
- **Letterhead**: Export to PNG at 300 DPI, 3x1.5 inch
- **Product packaging**: Export to PNG at 300 DPI, scale as needed

### File Formats
- **SVG**: Best for web and digital use (scalable)
- **PNG**: Best for print and when transparency is needed
- **JPG**: Use only when file size is critical (loses transparency)

## Export Instructions

### Using Inkscape (Free)
1. Open `eco_logo.svg` in Inkscape
2. Go to File → Export PNG Image
3. Set desired dimensions and DPI
4. Export

### Using Adobe Illustrator
1. Open `eco_logo.svg` in Illustrator
2. Go to File → Export → Export As
3. Choose format (PNG, JPG, etc.)
4. Set resolution and export

### Using Online Tools
- **Convertio.co**: Upload SVG, convert to PNG/JPG
- **CloudConvert.com**: Batch convert multiple formats

## Brand Guidelines

### Minimum Size
- **Print**: 0.5 inches wide minimum
- **Digital**: 50px wide minimum

### Clear Space
Maintain clear space around the logo equal to the height of the tree element.

### Color Variations
- **Full color**: Use as designed
- **Single color**: Use only the darkest green (#2e7d32)
- **White**: Use white version on dark backgrounds
- **Black**: Use black version for high contrast needs

## Accessibility
- Ensure sufficient contrast ratio (4.5:1 minimum)
- Provide alt text when using on websites
- Consider colorblind-friendly alternatives if needed

---

**Note**: This logo template is designed to be easily customizable. For professional use, consider having a graphic designer refine the final version with your specific brand requirements.
