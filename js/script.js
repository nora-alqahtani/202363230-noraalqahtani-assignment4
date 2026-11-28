// Contact form validation and feedback

// Advanced Contact Form Validation
const contactForm = document.getElementById("contact-form");
const formFeedback = document.getElementById("form-feedback");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const emailInput = document.getElementById("email");
  const email = emailInput.value.trim();
  const message = document.getElementById("message").value.trim();

  formFeedback.className = "";

  if (!name || !email || !message) {
    formFeedback.textContent = "Please fill in all fields.";
    formFeedback.className = "feedback-error";
    return;
  }

  if (name.length < 2) {
    formFeedback.textContent = "Name must contain at least 2 characters.";
    formFeedback.className = "feedback-error";
    return;
  }

  if (!emailInput.validity.valid) {
    formFeedback.textContent = "Please enter a valid email address.";
    formFeedback.className = "feedback-error";
    return;
  }

  if (message.length < 10) {
    formFeedback.textContent = "Message must contain at least 10 characters.";
    formFeedback.className = "feedback-error";
    return;
  }

  const confirmed = window.confirm(
    `Confirm sending your message, ${name}?`
  );

  if (!confirmed) {
    formFeedback.textContent = "Message submission cancelled.";
    formFeedback.className = "feedback-error";
    return;
  }

  const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);

  const body = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
  );

  window.location.href =
    `mailto:s202363230@kfupm.edu.sa?subject=${subject}&body=${body}`;

  formFeedback.textContent =
    "Your message is ready. Please send it from your email application.";

  formFeedback.className = "feedback-success";
});

// Project Search, Filter, and Sort
const projectSearch = document.getElementById("project-search");
const projectFilter = document.getElementById("project-filter");
const projectSort = document.getElementById("project-sort");
const projectsContainer = document.querySelector(".projects-container");
const projectCards = Array.from(document.querySelectorAll(".project-card"));
const noProjectsMessage = document.getElementById("no-projects-message");

function getProjectName(card) {
  return card.querySelector("h3").textContent
    .replace(/^Project \d+\s*[—–-]\s*/i, "")
    .trim();
}
function updateProjects() {
  const searchText = projectSearch.value.toLowerCase().trim();
  const category = projectFilter.value;
  const sortBy = projectSort.value;

  // Filter projects by search text and category
  const visibleProjects = projectCards.filter(function (card) {
    const name = card.querySelector("h3").textContent.toLowerCase();

    const matchesSearch = name.includes(searchText);
    const matchesCategory =
      category === "all" || card.dataset.category === category;

    return matchesSearch && matchesCategory;
  });

  // Sort the matching projects

  if (sortBy === "az") {
    visibleProjects.sort((a, b) =>
      getProjectName(a).localeCompare(getProjectName(b))
    );
  } else if (sortBy === "za") {
    visibleProjects.sort((a, b) =>
      getProjectName(b).localeCompare(getProjectName(a))
    );
  } else {
    // Restore the original project order
    visibleProjects.sort(
      (a, b) => projectCards.indexOf(a) - projectCards.indexOf(b)
    );
  }


  // Hide unmatched projects
  projectCards.forEach(function (card) {
    card.hidden = !visibleProjects.includes(card);
    card.style.display = card.hidden ? "none" : "";
  });

  // Display matching projects in sorted order
  visibleProjects.forEach(function (card) {
    projectsContainer.appendChild(card);
  });

  // Show a message when no projects match
  noProjectsMessage.hidden = visibleProjects.length > 0;
}

projectSearch.addEventListener("input", updateProjects);
projectFilter.addEventListener("change", updateProjects);
projectSort.addEventListener("change", updateProjects);

updateProjects();


// Dark and light mode
const themeToggle = document.getElementById("theme-toggle");

function applyTheme(theme) {
  const isDark = theme === "dark";

  document.body.classList.toggle("dark-mode", isDark);
  themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
  themeToggle.setAttribute("aria-pressed", String(isDark));
}

const savedTheme = localStorage.getItem("portfolio-theme");
applyTheme(savedTheme === "dark" ? "dark" : "light");

themeToggle.addEventListener("click", function () {
  const newTheme = document.body.classList.contains("dark-mode")
    ? "light"
    : "dark";

  applyTheme(newTheme);
  localStorage.setItem("portfolio-theme", newTheme);
});


// GitHub API Integration
const githubRepos = document.getElementById("github-repos");

async function fetchGitHubRepos() {
  githubRepos.textContent = "Loading GitHub repositories...";

  try {
    const response = await fetch(
      "https://api.github.com/users/nora-alqahtani/repos?sort=updated&per_page=6"
    );

    if (!response.ok) {
      throw new Error("Failed to fetch repositories");
    }

    const repos = await response.json();

    const displayRepos = repos.filter(
      repo =>
        repo.name.toLowerCase() !== "fayidh" &&
        repo.name.toLowerCase() !== "202363230-noraalqahtani-assignment3"
    );

    // Fetch the team repository separately
    try {
      const teamResponse = await fetch(
        "https://api.github.com/repos/lluja1n/Phase4-Fayidh"
      );

      if (!teamResponse.ok) {
        throw new Error("Failed to fetch Fayidh");
      }

      const fayidhRepo = await teamResponse.json();
      displayRepos.unshift(fayidhRepo);

    } catch (error) {
      console.warn("Fayidh repository unavailable:", error);
    }

    githubRepos.innerHTML = "";

    if (displayRepos.length === 0) {
      githubRepos.textContent = "No public repositories found.";
      return;
    }

    const customDescriptions = {
      "Phase4-Fayidh":
        "A web-based marketplace for selling and donating surplus materials and equipment.",

      "202363230-noraalqahtani-assignment4":
        "My final personal portfolio with interactive features and an improved design.",

      "recipe-book":
        "A recipe book project for exploring and organizing recipes.",

      "proj":
        "A web development project created to practice programming and website design."
    };

    displayRepos.forEach(repo => {
      const card = document.createElement("div");
      card.className = "github-repo-card";

      const title = document.createElement("h3");
      title.textContent = repo.name;

      const description = document.createElement("p");
      description.textContent =
        customDescriptions[repo.name] ||
        repo.description ||
        "No description available.";

      const link = document.createElement("a");
      link.href = repo.html_url;
      link.textContent = "View on GitHub";
      link.target = "_blank";
      link.rel = "noopener noreferrer";

      card.append(title, description, link);
      githubRepos.appendChild(card);
    });

  } catch (error) {
    githubRepos.innerHTML = `
  <p class="github-error">
    Unable to load GitHub repositories.
    Please check your connection and try again.
  </p>
`;

    const retryButton = document.createElement("button");
    retryButton.type = "button";
    retryButton.textContent = "Try Again";
    retryButton.className = "retry-btn";

    retryButton.addEventListener("click", fetchGitHubRepos);
    githubRepos.appendChild(retryButton);

    console.error("GitHub API error:", error);
  }
}

fetchGitHubRepos();

// Project details data
const projectDetails = {
  parking: {
    title: "KFUPM Parking Reservation System",
    description: "A prototype designed to simplify parking reservations on campus.",
    technologies: "UI/UX Design, Prototyping",
    contribution: "Contributed to designing the user interface and reservation workflow."
  },

  filesystem: {
    title: "In-Memory File System Simulator",
    description: "A simulator that manages files and directories in memory.",
    technologies: "Java, OOP, Data Structures",
    contribution: "Implemented file management functionality using programming concepts."
  },

  fayidh: {
    title: "Fayidh",
    description: "A marketplace connecting businesses to exchange surplus materials and reduce waste.",
    technologies: "HTML, CSS, JavaScript, Node.js, Express, MongoDB",
    contribution: "Responsible for developing seller functionality, including material listings and purchase request management."
  }
};

// Interactive Project Explorer
const projectModal = document.getElementById("project-modal");

document.querySelectorAll(".details-btn").forEach(button => {
  button.addEventListener("click", () => {
    const project = projectDetails[button.dataset.project];

    if (!project) return;

    document.getElementById("modal-title").textContent =
      project.title;

    document.getElementById("modal-description").textContent =
      project.description;

    document.getElementById("modal-technologies").textContent =
      project.technologies;

    document.getElementById("modal-contribution").textContent =
      project.contribution;

    projectModal.showModal();
  });
});

// Close the modal
document.getElementById("close-modal")
  .addEventListener("click", () => {
    projectModal.close();
  });