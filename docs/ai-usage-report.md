# AI Usage Report — Assignment 4

## 1. AI Tool Used

For Assignment 4, I used ChatGPT (OpenAI, GPT-6.2) to help me develop the final version of my personal portfolio website.

I used it to understand the assignment requirements, plan improvements, implement interactive features, improve API reliability, redesign the website, debug problems, optimize performance, deploy the website, and prepare documentation.

I continued developing my existing portfolio from Assignment 3 rather than rebuilding the website from scratch.

## 2. How I Used AI

### Assignment Planning and Repository Setup

I used ChatGPT to understand the assignment requirements and grading rubric. It helped me identify the necessary improvements and divide the development process into manageable steps.

It also guided me through creating a new GitHub repository for Assignment 4 while preserving my previous assignments.

### Website Structure and Content

ChatGPT suggested several improvements to the existing HTML structure, including:

- A professional hero section with navigation buttons.
- A Technical Skills section organized into four categories.
- Improved navigation links.
- Technology tags for project cards.
- Adding Fayidh as a third featured project.

I integrated these changes into my existing website and tested the content and navigation.

### Interactive Project Explorer

I used ChatGPT to help implement an Interactive Project Explorer as a new feature for my portfolio.

The feature uses the HTML Dialog API, JavaScript event listeners, data attributes, and DOM manipulation to display additional information about each project.

During testing, I noticed that the View Details buttons did not open the modal. ChatGPT helped me identify that the JavaScript file was being loaded before the dialog element was available in the DOM.

I corrected the script placement and tested the buttons again to confirm that the feature worked correctly.

### GitHub API Integration

I used ChatGPT to improve the existing GitHub REST API integration by adding:

- A loading message while retrieving repositories.
- Separate error handling for the Fayidh repository request.
- Clear error feedback when the main request fails.
- A Try Again button.
- Updated custom repository descriptions.

I decided to exclude Assignments 1, 2, and 3 from the displayed repositories because Assignment 4 represents the final version of my portfolio.

I also requested additional styling for the error message and retry button to make them clearer and more consistent with the website design.

I tested the repository display and error handling in the browser.

### Contact Form and Email Integration

ChatGPT helped me improve the contact form so visitors could use it to prepare and send an email.

The previous implementation only validated user input. The updated implementation uses `mailto:` and `encodeURIComponent()` to prepare an email containing the visitor's information and message.

I tested this feature by entering valid information, opening the email application, and successfully sending the prepared email.

### UI Styling and Responsive Design

I used ChatGPT to help redesign the stylesheet while maintaining the original blue color scheme.

The main improvements included:

- CSS variables for reusable theme colors.
- A gradient hero section.
- Consistent button styling.
- Responsive project and technical skill cards.
- Project modal styling.
- Improved light and dark mode.
- Keyboard focus indicators.
- Reduced motion support.
- Removal of duplicated CSS rules.

I applied the changes and tested the website's appearance and functionality in both light and dark mode.

### Performance Optimization

I used ChatGPT to help analyze my initial Google Lighthouse report, which showed a mobile performance score of 77/100 and a Cumulative Layout Shift (CLS) value of 0.759.

Based on the suggested solution, I added `min-height: 450px` to the GitHub repositories container to reserve space for dynamically loaded content. I also repeated the test using the homepage URL.

The final local testing results were:

| Category | Initial Mobile | Final Mobile | Final Desktop |
|---|---|---|---|
| Performance | 77/100 | 100/100 | 100/100 |
| Accessibility | 100/100 | 100/100 | 100/100 |
| Best Practices | 100/100 | 100/100 | 100/100 |
| SEO | 100/100 | 100/100 | 100/100 |

The mobile performance score improved by 23 points. However, since the tested URL also changed, the improvement cannot be attributed entirely to the CSS modification.

### Website Deployment

I used ChatGPT for guidance on deploying the website using GitHub Pages.

I configured the deployment to use the main branch and root directory of my repository. After deployment, I accessed the live website and tested its functionality.

### Documentation and Presentation

I used ChatGPT to help update the README, technical documentation, and AI usage report according to the assignment requirements.

I reviewed the documentation and rewrote the technical documentation using my own wording while preserving the important technical details.

I also used ChatGPT to suggest a short bullet-point presentation script, which I am adapting to my own speaking style and demonstration.

## 3. Benefits and Challenges

Using ChatGPT helped me organize the development process, save time, and improve my existing portfolio without starting from scratch.

It was particularly useful for understanding the assignment requirements, implementing interactive features, debugging JavaScript, improving API error handling, and interpreting Lighthouse results.

However, some AI suggestions required additional changes and testing.

For example, the initial placement of the project dialog caused the View Details buttons to stop working. I corrected the script placement after identifying the cause of the problem.

The suggested GitHub repository filtering also required further changes because I wanted to exclude all previous portfolio assignments, not only Assignment 3.

Another challenge was identifying the reason behind the low initial performance score. I reviewed the Lighthouse report, applied the suggested adjustment, and repeated the tests to evaluate the results.

These experiences helped me understand that AI-generated suggestions should be reviewed, modified when necessary, and tested before being included in the final application.

## 4. What I Learned

Through Assignment 4, I improved my understanding of:

- Organizing a complete personal web application.
- Using semantic HTML and data attributes.
- Creating interactive modals using the HTML Dialog API.
- Understanding JavaScript execution order and DOM availability.
- Handling asynchronous API requests and errors.
- Implementing loading, error, and retry states.
- Using CSS variables to manage website themes.
- Creating responsive and accessible layouts.
- Using `mailto:` and `encodeURIComponent()` for email integration.
- Understanding layout shifting and website performance.
- Testing websites using Google Lighthouse.
- Deploying static websites using GitHub Pages.
- Preparing technical documentation and user guidance.

I also learned how to evaluate AI suggestions and verify their effectiveness through practical testing.

## 5. Responsible Use and Modifications

I used ChatGPT as a development and learning tool throughout the assignment rather than accepting its suggestions without reviewing them.

I integrated the suggested improvements into my existing portfolio based on the assignment requirements and my personal preferences.

My decisions, modifications, and verification activities included:

- Preserving my original portfolio content and academic projects.
- Adding Fayidh as a featured project.
- Excluding previous portfolio assignments from the GitHub repository display.
- Requesting clearer styling for API error messages.
- Correcting the script placement to resolve the project modal issue.
- Testing the contact form by successfully sending an email.
- Adding a minimum height to the GitHub repositories container.
- Testing the website's functionality, themes, and responsive layout.
- Running Lighthouse tests in mobile and desktop modes.
- Configuring GitHub Pages and testing the deployed website.
- Rewriting the technical documentation and reviewing its accuracy.
- Adapting the suggested presentation script to my own speaking style.

I used browser testing and Lighthouse results to verify the suggested solutions and identify issues that required further adjustments.

The complete AI conversations and original intermediate AI-generated artifacts are included separately in the AI Evidence ZIP.

## 6. AI Usage Log

The following table documents my AI assistance during Assignment 4. The conversation and artifact IDs correspond to the evidence files included in the AI Evidence ZIP.

| ID | Tool (model) | Date | Purpose | Files affected | What I changed and how I verified it |
|---|---|---|---|---|---|
| C01 | ChatGPT (OpenAI, GPT-6.2) | November 28, 2026 | Assignment planning, repository setup, website development, Project Explorer, API improvements, contact functionality, CSS redesign, debugging, performance testing, deployment, documentation, and presentation guidance. | `index.html`, `css/styles.css`, `js/script.js`, `README.md`, `docs/technical-documentation.md`, `docs/ai-usage-report.md`, presentation script | Integrated the suggested improvements, customized repository filtering, requested error styling changes, corrected modal script placement, tested website features, sent a test email, verified Lighthouse results, tested deployment, and reviewed the documentation. |
| A01 | ChatGPT (OpenAI, GPT-6.2) | November 28, 2026 | HTML structure and content suggestions. | `index.html` | Integrated the new sections into the existing website and tested navigation and content. |
| A02 | ChatGPT (OpenAI, GPT-6.2) | November 28, 2026 | Interactive Project Explorer implementation. | `index.html`, `js/script.js` | Corrected script placement and tested the project details buttons. |
| A03 | ChatGPT (OpenAI, GPT-6.2) | November 28, 2026 | GitHub API improvements and error handling. | `js/script.js`, `css/styles.css` | Excluded previous assignments, requested improved error styling, and tested repository loading and retry functionality. |
| A04 | ChatGPT (OpenAI, GPT-6.2) | November 28, 2026 | Contact form email integration. | `js/script.js` | Configured the recipient email and verified the functionality by sending a test email. |
| A05 | ChatGPT (OpenAI, GPT-6.2) | November 28, 2026 | CSS redesign and performance optimization. | `css/styles.css` | Added minimum height for the GitHub section and verified responsiveness, themes, and Lighthouse results. |
| A06 | ChatGPT (OpenAI, GPT-6.2) | November 28, 2026 | README draft. | `README.md` | Reviewed the project description, setup instructions, features, and deployment link. |
| A07 | ChatGPT (OpenAI, GPT-6.2) | November 28, 2026 | Technical documentation draft. | `docs/technical-documentation.md` | Rewrote the documentation using my own wording and checked its technical accuracy. |
| A08 | ChatGPT (OpenAI, GPT-6.2) | November 28, 2026 | AI usage report draft. | `docs/ai-usage-report.md` | Reviewed the report against my actual AI usage, modifications, and testing activities. |
| A09 | ChatGPT (OpenAI, GPT-6.2) | November 28, 2026 | Suggested presentation talking points. | Presentation script | Adapting the suggested bullet points to my own wording and live demonstration. |

## 7. AI Declaration

I declare that this report and the attached evidence document all of my AI use in this assignment, with complete and unedited conversations, and that I understand and can explain all the code I submitted. I understand that undeclared AI use or a false declaration will be treated as plagiarism according to KFUPM regulations.

**Student Name:** Nora Alqahtani

**Student ID:** 202363230

**Date:** November 28, 2026

**Signature:** Nora Alqahtanis