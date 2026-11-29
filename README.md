# BuildCraft — Construction Company Website

A modern, responsive, bilingual construction company website developed as a personal Web Development portfolio project.

BuildCraft is a fictional construction company created to demonstrate practical front-end development skills, responsive web design, interactive user interfaces, and multilingual website functionality.

## Project Overview

BuildCraft V1.0 is a five-page business website designed for a construction company offering building, renovation, and related construction services.

The website features a modern dark navy and orange design, responsive layouts for different screen sizes, and support for both Thai and English.

The project was developed using HTML, CSS, and vanilla JavaScript without relying on a front-end framework.

## Key Features

### Responsive Web Design
- Responsive layouts for desktop, tablet, and mobile devices
- Mobile-friendly navigation with a hamburger menu
- Responsive image galleries, content cards, forms, and footers

### Bilingual Support (Thai / English)
- Language switching between Thai and English
- Language preference saved using localStorage
- Consistent translations across all five pages
- Multilingual project details and contact form messages

### Interactive Project Gallery
- Project filtering by category
- Category-based navigation using URL query parameters
- Interactive project detail modal
- Project descriptions available in Thai and English
- Modal closing through the close button, backdrop, or Escape key

### Contact and Quotation Form
- Responsive contact form interface
- Required-field validation
- Email and phone number validation
- Language-specific demonstration confirmation messages
- Google Maps integration

**Note:** The contact form is a front-end demonstration. It does not connect to a backend, send emails, or submit information to a server.

## Website Pages

| Page | Description |
|---|---|
| Home | Landing page featuring the company introduction, services, projects, and calls to action |
| About Us | Company background, mission, vision, values, and statistics |
| Services | Construction services, service details, benefits, and quotation CTA |
| Projects | Filterable construction project gallery with detailed modal views |
| Contact Us | Contact information, quotation form, location map, and business hours |

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Semantic page structure |
| CSS3 | Styling, layout, and responsive design |
| JavaScript (ES6+) | Interactive features and multilingual functionality |
| CSS Grid & Flexbox | Responsive component layouts |
| Local Storage | Saving language preferences |
| Google Maps Embed | Displaying company location |
| Git & GitHub | Version control and source code hosting |

## Project Structure

```text
buildcraft/
├── assets/
│   ├── icons/
│   ├── images/
│   └── logos/
├── css/
│   ├── about.css
│   ├── common.css
│   ├── contact.css
│   ├── home.css
│   ├── projects.css
│   ├── services.css
│   └── variables.css
├── js/
│   ├── main.js
│   └── translations.js
├── index.html
├── about.html
├── services.html
├── projects.html
├── contact.html
└── README.md
```

## Getting Started

This is a static front-end website. No package installation or build process is required.

1. Clone or download the repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` in a web browser.
4. Navigate between pages and explore the website.

For local development, a tool such as VS Code Live Server can also be used.

## Responsive Testing

BuildCraft V1.0 was manually tested using Chrome DevTools at the following viewport sizes:

| Device | Viewport |
|---|---|
| Desktop | 1440 × 900 px |
| Tablet | 768 × 1024 px |
| Mobile | 390 × 844 px |

All five pages passed the planned responsive and functional testing checklists at these viewport sizes.

Testing covered navigation, page layouts, bilingual content, project filtering, modal interactions, form validation, and responsive components.

## Screenshots

### Home Page
![BuildCraft Home Page](screenshots/home-desktop.png)

### About Us Page
![BuildCraft About Us Page](screenshots/about-desktop.png)

### Services Page
![BuildCraft Services Page](screenshots/services-desktop.png)

### Projects Page
![BuildCraft Projects Page](screenshots/projects-desktop.png)

### Contact Us Page
![BuildCraft Contact Us Page](screenshots/contact-desktop.png)

## Live Demo

🌐 [View Live Website](https://ratthaphum2583-prog.github.io/buildcraft-website/)

The website is hosted on GitHub Pages and supports both Thai and English.

## Project Status

**Version:** 1.0  
**Status:** Front-end development complete — responsive and functional testing passed  
**Project Type:** Personal portfolio / fictional business website

## Disclaimer

BuildCraft is a fictional business created for portfolio demonstration purposes. Project content, company details, and example construction projects are intended to showcase website design and development rather than represent an operating construction company.

## Developer

Developed as an independent Web Development portfolio project to demonstrate practical skills in HTML, CSS, JavaScript, responsive design, and front-end user interface development.