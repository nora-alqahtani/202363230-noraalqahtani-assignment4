# Personal Portfolio Website — Assignment 4

## About the Project

This project is the final version of my personal portfolio website developed for SWE 363 — Web Engineering. It builds on my previous assignments by improving the website's design, functionality, performance, and overall user experience.

The website introduces my background as a Computer Science student at KFUPM, presents my technical skills, showcases my academic projects, and provides a way for visitors to contact me.

Assignment 4 focuses on delivering a complete, professional, responsive, and publicly accessible portfolio website.

## Live Website

The website is deployed using GitHub Pages and can be accessed through the following link:

https://nora-alqahtani.github.io/202363230-noraalqahtani-assignment4/

## Features

- Professional hero section with navigation buttons
- About Me section presenting my academic background and interests
- Technical Skills section organized into different categories
- Three academic projects with images and technology tags
- Interactive Project Explorer with detailed project information
- Live project search, category filtering, and alphabetical sorting
- GitHub REST API integration to display public repositories dynamically
- GitHub API loading messages, error handling, and retry functionality
- Dark and light mode with preferences saved using `localStorage`
- Contact form validation with email application integration
- Responsive design for desktop, tablet, and mobile screens
- Consistent styling using CSS variables
- Keyboard accessibility and reduced motion support
- Performance optimization and Lighthouse testing
- Public deployment using GitHub Pages

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- GitHub REST API
- Fetch API with `async/await`
- CSS Flexbox and CSS Grid
- CSS Custom Properties
- Media Queries
- Web Storage API (`localStorage`)
- HTML Dialog API
- Google Lighthouse
- Git and GitHub
- GitHub Pages

## Projects Included

### KFUPM Parking Reservation System

Designed a parking reservation system prototype that helps users view parking availability and reserve parking spaces efficiently.

### In-Memory File System Simulator

Developed an in-memory file system simulator using OOP, HashMaps, trees, DFS, and KMP to support efficient file operations.

### Fayidh — Surplus Materials Marketplace

A team-based web application that connects businesses with surplus materials to other businesses that can benefit from them. The project aims to reduce waste and encourage the reuse of available resources.

My role focuses on developing seller functionality, including managing material listings and purchase requests.

## Project Structure

```text
202363230-noraalqahtani-assignment4/
├── assets/
│   └── images/
│       ├── file-system-project.png
│       ├── parking-project.png
│       └── fayidh-project.png
├── css/
│   └── styles.css
├── docs/
│   ├── ai-usage-report.md
│   └── technical-documentation.md
├── js/
│   └── script.js
├── presentation/
│   └── demo-video.mp4
├── .gitignore
├── index.html
└── README.md
```

### File Descriptions

- `index.html` — Contains the website structure, navigation, hero section, About Me, Technical Skills, Projects, GitHub Repositories, Contact, and project details modal.
- `css/styles.css` — Contains the website styling, responsive layouts, theme variables, buttons, cards, modal design, and accessibility styles.
- `js/script.js` — Handles project search, filtering, sorting, theme switching, GitHub API integration, project details, and contact form functionality.
- `assets/images/` — Stores images of my academic projects.
- `docs/ai-usage-report.md` — Documents AI tools, usage logs, modifications, challenges, learning outcomes, and the AI usage declaration.
- `docs/technical-documentation.md` — Explains the technical implementation, user guide, testing, performance optimization, and challenges.
- `README.md` — Provides project information, features, and setup instructions.
- `.gitignore` — Excludes unnecessary files and AI evidence from the repository.

## How to Run

### Prerequisites

- A modern web browser
- Git
- Visual Studio Code with the Live Server extension
- An internet connection for GitHub API integration

### Local Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/nora-alqahtani/202363230-noraalqahtani-assignment4.git
   ```

2. Navigate to the project directory:

   ```bash
   cd 202363230-noraalqahtani-assignment4
   ```

3. Open the project folder in Visual Studio Code.

4. Right-click `index.html` and select **Open with Live Server**.

5. The website will open in a browser, typically at:

   ```text
   http://127.0.0.1:5500/
   ```

No additional dependencies, database, or backend server are required.

Alternatively, visitors can access the deployed website directly without installing any tools.

## Main Functionality

### Interactive Project Explorer

Visitors can click the **View Details** button on any project card to open a modal containing the project overview, technologies used, and my contribution.

The feature uses JavaScript event listeners, data attributes, DOM manipulation, and the HTML Dialog API. It allows visitors to explore project information without leaving the main page.

### GitHub API Integration

The website connects to the GitHub REST API using `fetch()` and `async/await` to retrieve and display public repositories.

The Fayidh team repository is fetched separately, and older portfolio assignments are excluded to avoid displaying multiple versions of the same website.

The API integration includes:

- Loading feedback while retrieving repositories.
- Error handling for unsuccessful requests.
- Separate error handling for the Fayidh team repository.
- A retry button that allows visitors to request the data again.

### Project Search, Filtering, and Sorting

Visitors can search projects by name, filter them by category, and sort them alphabetically.

These features work together using JavaScript array methods and conditional logic. A message appears when no projects match the selected criteria.

### Dark and Light Mode

Visitors can switch between light and dark themes. The selected preference is saved using `localStorage`, allowing the website to remember it after refreshing.

CSS variables are used to maintain consistent colors across different sections and components.

### Contact Form

The contact form validates the visitor's name, email address, and message.

- All fields must be completed.
- Name must contain at least two characters.
- Email must have a valid format.
- Message must contain at least ten characters.
- A confirmation dialog appears before proceeding.

After successful validation, the website opens the visitor's default email application with a prepared subject and message using `mailto:`.

The visitor must send the email through their email application. The website does not automatically send or store messages on a server.

## Performance and Compatibility

The website was tested using Google Lighthouse in both mobile and desktop modes.

### Final Local Lighthouse Results

| Category | Mobile | Desktop |
|---|---|---|
| Performance | 100/100 | 100/100 |
| Accessibility | 100/100 | 100/100 |
| Best Practices | 100/100 | 100/100 |
| SEO | 100/100 | 100/100 |

During development, an initial mobile Lighthouse test produced a performance score of 77/100 due mainly to layout shifting. After addressing layout stability and testing the homepage, the performance score reached 100/100.

Performance and usability improvements include:

- Reserving space for dynamically loaded GitHub repositories.
- Lazy loading project images.
- Removing duplicated CSS rules.
- Using reusable CSS variables.
- Avoiding unnecessary external dependencies.
- Supporting responsive layouts and reduced motion preferences.

The website was also manually tested to verify its navigation, project details, search, filtering, sorting, theme switching, contact functionality, and responsive layout.

Further technical details and testing information are available in `docs/technical-documentation.md`.

## AI Usage

I used ChatGPT (OpenAI) during Assignment 4 to assist with understanding the assignment requirements, improving the website structure, developing the Interactive Project Explorer, improving GitHub API error handling, redesigning the CSS, debugging, performance optimization, and documentation.

I tested the suggested features in the browser and used Lighthouse to evaluate the website's performance. AI assistance helped me understand implementation choices and identify issues during development.

Detailed AI usage information, including usage logs, modifications, verification methods, benefits, challenges, learning outcomes, and the required declaration, is documented in `docs/ai-usage-report.md`.

## Future Improvements

- Add more academic and personal projects.
- Expand project details with additional screenshots and demonstrations.
- Improve the contact form using a dedicated email service.
- Continue improving the portfolio as I develop new technical skills.

## Author

Nora Alqahtani

SWE 363 — Web Engineering

King Fahd University of Petroleum and Minerals (KFUPM)

## Repository

https://github.com/nora-alqahtani/202363230-noraalqahtani-assignment4