# Technical Documentation — Assignment 4

## 1. Project Overview

This project represents the final version of my personal portfolio website for SWE 363 — Web Engineering. It continues the work completed in Assignments 1, 2, and 3 using HTML, CSS, and JavaScript.

In Assignment 4, I focused on improving the website's organization, appearance, functionality, performance, and accessibility. I introduced an Interactive Project Explorer, improved the GitHub API error handling, updated the contact form, and published the website through GitHub Pages.

The purpose of this assignment was to create a complete and professional portfolio that allows visitors to easily explore my academic background, technical skills, and projects.

## 2. System Architecture

The portfolio follows a client-side architecture. HTML defines the website's structure and content, CSS manages its design and layout, and JavaScript handles its interactive features.

```text
User / Web Browser
        |
        v
    index.html
        |
        +-- css/styles.css
        |   Design, themes, and responsive layouts
        |
        +-- js/script.js
            |
            +-- Project Explorer
            +-- Search, filtering, and sorting
            +-- localStorage
            +-- Contact form and mailto
            +-- Fetch API --> GitHub REST API
```

The application does not depend on a backend server or database. Instead, repository information is fetched directly from the GitHub REST API.

GitHub Pages is used to host and serve the static website files.

## 3. HTML Structure

I used semantic HTML elements to keep the website organized and improve accessibility.

- `header` includes my name, navigation links, and theme toggle button.
- `nav` allows visitors to move between the website sections.
- `main` holds the primary content of the website.
- `section` organizes the Hero, About Me, Technical Skills, Projects, GitHub Repositories, and Contact sections.
- `article` represents each academic project card.
- `dialog` presents additional information about individual projects.
- `form` contains the contact form fields.
- `footer` displays the footer information.

For Assignment 4, I introduced a hero section with navigation buttons and a Technical Skills section divided into four categories.

The project cards were also updated with technology tags and View Details buttons.

I used the `data-project` attribute to identify individual projects and the `data-category` attribute to support project filtering.

## 4. CSS and Responsive Design

All website styling is located in `css/styles.css`.

I reorganized and improved the stylesheet to make the design more consistent, readable, and easier to maintain while preserving the original blue color scheme.

### 4.1 CSS Custom Properties

CSS variables are used to manage common design values, including colors, backgrounds, borders, and shadows.

For example:

```css
:root {
  --primary: #2563eb;
  --background: #f4f7fb;
  --surface: #ffffff;
  --text: #1e293b;
}
```

Using these variables helps avoid repeating the same color values throughout the stylesheet and makes future design changes easier.

Dark mode works by overriding these variables rather than defining separate styles for every website component.

### 4.2 Layout and Responsiveness

I used Flexbox to arrange navigation links, buttons, form elements, and card content.

CSS Grid is used to display technical skills, academic projects, and GitHub repositories.

The responsive layout uses three main breakpoints:

| Screen Width | Layout Adjustment |
|---|---|
| Above 1024px | Three academic project cards per row |
| 1024px or smaller | Two academic project cards per row |
| 768px or smaller | Single-column project, skills, and GitHub layouts |
| 480px or smaller | Vertically arranged hero buttons and smaller project images |

These responsive adjustments help maintain a suitable layout across desktop, tablet, and mobile screen sizes.

### 4.3 Visual Design

The updated website includes the following design improvements:

- A hero section with a gradient background.
- Matching button colors and hover effects.
- Rounded project and technical skill cards.
- Technology tags for academic projects.
- A styled modal for displaying project details.
- Better spacing and typography.
- Consistent light and dark mode styling.
- Clearly styled success and error feedback messages.

### 4.4 Accessibility

I improved keyboard accessibility by adding visible focus indicators using `:focus-visible`.

The website also includes alternative text for project images, clear navigation links, and accessible button labels.

The `prefers-reduced-motion` media query is used to disable smooth scrolling and transitions for visitors who prefer less motion.

## 5. JavaScript Implementation

The interactive features of the website are implemented in `js/script.js`.

### 5.1 Interactive Project Explorer

The Interactive Project Explorer is one of the main features added in Assignment 4.

It gives visitors access to more detailed project information without requiring them to leave the current page.

Each project card includes a View Details button identified by a unique `data-project` attribute.

Project information is stored inside a JavaScript object named `projectDetails`. The stored information includes the project title, description, technologies used, and my contribution.

When a visitor selects a project, JavaScript accesses its information using:

```javascript
const project = projectDetails[button.dataset.project];
```

The selected information is displayed inside the modal using `textContent`. The modal is then opened using:

```javascript
projectModal.showModal();
```

Visitors can close the modal using the close button, which calls:

```javascript
projectModal.close();
```

I used the native HTML Dialog API to implement this feature without installing additional JavaScript libraries.

This approach keeps the main project cards simple while allowing visitors to explore more detailed information when needed.

### 5.2 GitHub API Integration

The portfolio uses the GitHub REST API to display public repository information dynamically.

API requests are handled using `fetch()` together with `async/await`.

The implementation uses two endpoints:

| Endpoint | Purpose |
|---|---|
| `https://api.github.com/users/nora-alqahtani/repos?sort=updated&per_page=6` | Retrieve recent public repositories |
| `https://api.github.com/repos/lluja1n/Phase4-Fayidh` | Retrieve the Fayidh team repository |

JavaScript reads the JSON response and generates repository cards containing the repository name, description, and GitHub link.

Previous portfolio assignments and the older Fayidh repository are excluded to prevent unnecessary duplication.

In Assignment 4, I improved this feature by introducing:

- A loading message while waiting for repository data.
- Independent error handling for the Fayidh repository request.
- A styled error message if the main API request fails.
- A Try Again button that allows visitors to repeat the request.
- Improved custom repository descriptions.

If the request for the Fayidh repository is unsuccessful, the website can still display my personal repositories.

This makes the integration more reliable because a problem with the additional request does not prevent the entire section from loading.

### 5.3 Project Search, Filtering, and Sorting

The Projects section allows visitors to find projects by entering a name, selecting a category, or changing the display order.

The available filtering categories are All Projects, Web Projects, and Programming Projects.

Visitors can also choose between Default Order, Name A–Z, and Name Z–A.

The following JavaScript methods are used:

| JavaScript Method | Purpose |
|---|---|
| `filter()` | Identify projects that match the selected conditions |
| `includes()` | Check whether the project name contains the search keyword |
| `sort()` | Organize projects according to the selected order |
| `localeCompare()` | Compare project names alphabetically |
| `appendChild()` | Update the order of project cards on the page |

Search, filtering, and sorting are combined so visitors can use them at the same time.

When no projects satisfy the selected conditions, a feedback message is displayed.

### 5.4 Dark and Light Mode

Visitors can change the website's appearance using the theme toggle button.

JavaScript switches themes by adding or removing the `dark-mode` class from the document body.

The selected theme is saved using:

```javascript
localStorage.setItem("portfolio-theme", newTheme);
```

When the website is opened again, JavaScript retrieves the saved preference using:

```javascript
localStorage.getItem("portfolio-theme");
```

This ensures that the selected theme remains active even after refreshing the page.

The button text and its `aria-pressed` attribute are also updated to represent the current theme.

### 5.5 Contact Form and Email Integration

The contact form allows visitors to enter their name, email address, and message.

Before proceeding, JavaScript checks the following requirements:

- Every field must be completed.
- The name must contain at least two characters.
- The email address must follow a valid format.
- The message must contain at least ten characters.
- The visitor must confirm the action.

If any condition is not satisfied, the website displays feedback explaining the issue.

In Assignment 3, the contact form only validated the entered information. In Assignment 4, I extended its functionality by using `mailto:`.

The email subject and message are encoded using `encodeURIComponent()` before the visitor's email application is opened.

The visitor can review the prepared email and send it through their email application.

The website does not automatically send emails or save contact information on a server.

## 6. Project Images and Performance Optimization

All academic project screenshots are located in `assets/images/`.

The portfolio contains images from three academic projects:

- KFUPM Parking Reservation System.
- In-Memory File System Simulator.
- Fayidh — Surplus Materials Marketplace.

Responsive image styling is used to ensure that the screenshots fit their containers without becoming distorted.

I also added `loading="lazy"` so the browser can delay loading project images until they are needed.

Additional performance improvements include:

- Reducing duplicated CSS declarations.
- Reusing CSS variables.
- Adding min-height: 450px to the GitHub repositories container to reduce layout shifting while repository data is loading.
- Avoiding unnecessary external libraries.
- Using native browser features to implement the project modal.

## 7. User Guide

### 7.1 Accessing the Website

The deployed portfolio is available at:

https://nora-alqahtani.github.io/202363230-noraalqahtani-assignment4/

Visitors can access the website directly without installing software or creating an account.

### 7.2 Navigating the Website

The navigation menu allows visitors to move directly to the About Me, Skills, Projects, GitHub, and Contact sections.

The hero section provides additional buttons for exploring projects and opening the contact section.

### 7.3 Exploring Projects

1. Open the Projects section.
2. Use the search field to find a project by name if needed.
3. Select a project category from the filter dropdown.
4. Choose the preferred sorting order.
5. Select View Details to read additional project information.
6. Close the modal using the close button or the Escape key.

### 7.4 Changing the Theme

Select the Dark Mode or Light Mode button in the header to change the website's appearance.

The selected preference is automatically saved and restored when the page is refreshed.

### 7.5 Viewing GitHub Repositories

Open the GitHub Repositories section to explore the dynamically loaded repositories.

Select View on GitHub to open the corresponding repository in a new browser tab.

If the repositories fail to load, check the internet connection and select Try Again.

### 7.6 Sending a Message

1. Open the Contact section.
2. Enter a name, valid email address, and message.
3. Click the contact form submission button.
4. Confirm the action.
5. Review the prepared email in the email application.
6. Send the email using the email application's Send button.

This feature requires an email application to be configured on the visitor's device.

## 8. Testing and Compatibility

### 8.1 Functional Testing

During development, I manually checked the website's functionality to make sure the features worked as expected.

| Feature | Testing Method | Result |
|---|---|---|
| Navigation | Tested navigation links and hero buttons | Passed |
| Technical Skills | Reviewed the section content and arrangement | Passed |
| Project Cards | Checked all three project cards and images | Passed |
| Project Explorer | Tested opening and closing project details | Passed |
| Search, Filter, and Sort | Tested different combinations of the available options | Passed |
| GitHub API | Verified that repositories loaded dynamically | Passed |
| API Error Handling | Disconnected the internet and tested error feedback and retry functionality | Passed |
| Contact Form | Checked input validation and email functionality | Passed |
| Dark Mode | Tested switching between light and dark themes | Passed |
| Responsive Design | Reviewed the layout at different screen sizes | Passed |

### 8.2 Performance Testing

I evaluated the website using Google Lighthouse in both mobile and desktop modes.

The initial mobile test returned the following scores:

| Category | Initial Mobile Score |
|---|---|
| Performance | 77/100 |
| Accessibility | 100/100 |
| Best Practices | 100/100 |
| SEO | 100/100 |

The report showed a Cumulative Layout Shift (CLS) value of 0.759. This indicated that some website elements were moving during the loading process.

To address the suspected cause, I reserved space for the dynamically loaded GitHub repositories. I also repeated the Lighthouse test using the homepage URL instead of a URL containing a section fragment.

### 8.3 Final Local Lighthouse Results

| Category | Mobile | Desktop |
|---|---|---|
| Performance | 100/100 | 100/100 |
| Accessibility | 100/100 | 100/100 |
| Best Practices | 100/100 | 100/100 |
| SEO | 100/100 | 100/100 |

The mobile performance score increased by 23 points, improving from 77 to 100.

However, because the tested URL was also changed, the improvement cannot be linked entirely to one CSS adjustment.

These scores reflect the local testing environment. Actual performance may differ depending on the browser, device, network connection, and availability of the GitHub API.

### 8.4 Browser and Device Compatibility

The portfolio is developed using standard HTML, CSS, and JavaScript features that are supported by modern web browsers.

I checked the responsive layout at different screen widths and used Lighthouse to evaluate the mobile and desktop experience.

Further testing on different physical devices and browsers could help identify compatibility problems that may not be detected through browser emulation.

## 9. File Organization

The project files are separated according to their responsibilities to keep the website organized and easier to maintain.

| File or Folder | Responsibility |
|---|---|
| `index.html` | Defines the website content and structure |
| `css/styles.css` | Manages styling, themes, responsive layouts, and appearance |
| `js/script.js` | Handles interactive functionality and API requests |
| `assets/images/` | Contains academic project screenshots |
| `docs/technical-documentation.md` | Explains the technical implementation, user guide, and testing |
| `docs/ai-usage-report.md` | Records AI assistance, modifications, and learning outcomes |
| `README.md` | Provides the project description and setup instructions |
| `.gitignore` | Prevents unnecessary and private files from being committed |

Separating the project into these files makes it easier to understand the implementation, apply changes, and maintain the website in the future.

## 10. Deployment

I published the portfolio using GitHub Pages.

The deployment settings are shown below:

| Setting | Value |
|---|---|
| Hosting Service | GitHub Pages |
| Deployment Source | Deploy from a branch |
| Branch | `main` |
| Folder | `/ (root)` |
| Protocol | HTTPS |

The website is publicly accessible without requiring a local server.

Future changes can be published by pushing updated files to the main branch of the GitHub repository.

After completing the deployment, I tested the live website to check that its features continued to work correctly. This also confirmed that the portfolio could be accessed independently of the local development environment.

## 11. Challenges and Solutions

### 11.1 Project Modal Not Opening

One issue I encountered was that clicking the View Details buttons did not open the project modal.

The problem occurred because the JavaScript file was loaded before the dialog element was available in the HTML document. Therefore, JavaScript could not access the required element during initialization.

I fixed this issue by moving the script element below the dialog and placing it before the closing body tag.

After making this change, I tested the View Details buttons again and confirmed that the modal opened correctly.

This experience helped me understand how script execution order affects access to HTML elements through the DOM.

### 11.2 GitHub API Reliability

The previous API implementation could prevent all repositories from being displayed if the request for the Fayidh repository failed.

To solve this problem, I handled the team repository request separately from the main request.

I also introduced a loading message, clearer error feedback, and a retry button.

I tested the error handling by disconnecting the internet and checking how the website responded.

This helped me better understand asynchronous requests and how to handle failures without affecting unrelated functionality.

### 11.3 Performance and Layout Shifting

The first mobile Lighthouse test returned a performance score of 77/100.

The report identified layout shifting as a significant issue affecting performance.

I reserved space for the GitHub repository content to address the suspected layout instability and repeated the test using the homepage URL.

The final local Lighthouse tests returned scores of 100/100 across all four categories in both mobile and desktop modes.

Through this process, I learned how dynamically loaded content can affect layout stability and overall performance measurements.

### 11.4 Contact Form Limitations

In the previous assignment, the contact form could validate input but did not provide a practical method for sending messages.

I addressed this limitation by introducing `mailto:` functionality, which prepares an email in the visitor's email application.

I tested the updated feature by entering valid information and sending the prepared email.

This provided a practical way for visitors to contact me without requiring a backend server.

## 12. Limitations and Future Improvements

Although the website is functional and publicly available, it still has some limitations:

- GitHub repository data requires an internet connection and an available GitHub API.
- Unauthenticated GitHub API requests have rate limits.
- The contact form depends on a configured email application.
- The portfolio does not use a backend server or database.
- Performance results can differ between testing environments.

Possible future improvements include adding more academic projects, providing more detailed project demonstrations, further optimizing images, and connecting the contact form to a dedicated service.

## 13. Learning Outcomes

Completing Assignment 4 helped me develop a better understanding of:

- Semantic HTML and DOM manipulation.
- CSS variables and reusable styling.
- Responsive layouts and web accessibility.
- JavaScript event handling.
- Asynchronous API integration and error handling.
- Browser storage and theme management.
- Debugging and website performance optimization.
- GitHub version control and website deployment.

This assignment gave me the opportunity to apply the concepts learned throughout SWE 363 to a complete personal portfolio website that I can continue improving in the future.