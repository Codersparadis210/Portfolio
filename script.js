// Feature: Dark mode toggle | Event: click | Switches the page between light and dark colors and updates the button text.
const darkModeButton = document.querySelector("#dark-mode-toggle");

darkModeButton.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  darkModeButton.textContent = isDark ? "Light mode" : "Dark mode";
});

// Project data used by renderProjects. Each category must match a data-category value in index.html.
const projects = [
  {
    title: "Cogproof Reputation Protocol",
    description: "Built a decentralized exchange solver reputation prototype anchored on Bitcoin during a hackathon. Designed clear behavioral scoring logic and a clean web interface for inspecting solver reliability.",
    category: "Web",
    owner: "Vedant",
    image: "images/project-cogproof.png",
    skills: ["JavaScript", "HTML5", "CSS3", "Bitcoin RPC"],
    githubUrl: "https://github.com/Codersparadis210/CogProof"
  },
  {
    title: "E.D.I.T.H. Desktop Assistant",
    description: "Created a hybrid desktop assistant with voice synthesis, screen vision capture, and local task automation. Structured modular command routing so requests execute reliably across tools.",
    category: "Backend",
    owner: "Vedant",
    image: "images/project-edith.png",
    skills: ["Python", "Electron", "REST APIs", "Edge TTS"],
    githubUrl: "https://github.com/Codersparadis210"
  },
  {
    title: "Bitcoin Solver Bot Integrity Checker (BICBS)",
    description: "Developed an integrity verification tool to audit solver bot behavior and detect anomalies in execution patterns. Focused on repeatable checks, clear status reporting, and reliable data handling.",
    category: "Data",
    owner: "Vedant",
    image: "images/project-bicbs.png",
    skills: ["Python", "Data Validation", "JSON/Log Analysis", "Git"],
    githubUrl: "https://github.com/Codersparadis210/Bitcoin-solver-bot-integrity-checker-BICBS-"
  },
  {
    title: "Emergency Campus Safety AI",
    description: "Built a campus safety application designed to support rapid emergency awareness and clear response workflows. Structured an accessible interface and alert logic focused on speed and clarity.",
    category: "Design",
    owner: "Vedant",
    image: "images/project-safety.png",
    skills: ["HTML5", "CSS3", "JavaScript", "UI/UX Workflows"],
    githubUrl: "https://github.com/Codersparadis210/Emergency-Campus-Safety-AI"
  }
];

const projectsContainer = document.querySelector("#projects-container");
const filterButtons = document.querySelectorAll("#filter-buttons .filter-btn");

// Feature: Projects built from an array | Event: none (runs when the page loads) | Clears the container and builds one card for every project in the list.
function renderProjects(projectList) {
  projectsContainer.textContent = "";

  projectList.forEach((project) => {
    const card = document.createElement("article");
    card.classList.add("project-card");

    const image = document.createElement("img");
    image.src = project.image;
    image.alt = `${project.title} project preview`;
    image.width = 400;
    image.height = 180;
    image.classList.add("project-image");

    const heading = document.createElement("h3");
    heading.textContent = project.title;

    const categoryBadge = document.createElement("span");
    categoryBadge.textContent = project.category;
    categoryBadge.classList.add("project-category");

    const ownerLabel = document.createElement("span");
    ownerLabel.textContent = `Built by: ${project.owner}`;
    ownerLabel.classList.add("project-owner");

    const descriptionPara = document.createElement("p");
    descriptionPara.textContent = project.description;
    descriptionPara.classList.add("project-description");

    const repoLink = document.createElement("a");
    repoLink.href = project.githubUrl;
    repoLink.target = "_blank";
    repoLink.rel = "noopener noreferrer";
    repoLink.textContent = "GitHub Repository";
    repoLink.classList.add("project-repo-link");

    const skillsButton = document.createElement("button");
    skillsButton.type = "button";
    skillsButton.textContent = "Technical Skills";
    skillsButton.classList.add("skills-toggle-btn");

    // Feature: Technical Skills button | Event: click | Swaps this card's description with its technical skills, and back.
    // showingSkills is declared inside the loop so every card keeps track of its own state.
    let showingSkills = false;

    skillsButton.addEventListener("click", () => {
      if (!showingSkills) {
        descriptionPara.textContent = `Technical Skills: ${project.skills.join(", ")}`;
        skillsButton.textContent = "Description";
        showingSkills = true;
      } else {
        descriptionPara.textContent = project.description;
        skillsButton.textContent = "Technical Skills";
        showingSkills = false;
      }
    });

    card.appendChild(image);
    card.appendChild(heading);
    card.appendChild(categoryBadge);
    card.appendChild(ownerLabel);
    card.appendChild(descriptionPara);
    card.appendChild(repoLink);
    card.appendChild(skillsButton);

    projectsContainer.appendChild(card);
  });
}

renderProjects(projects);

// Feature: Category filter buttons | Event: click | Shows only the projects in the clicked category and marks that button as active.
filterButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    const selectedCategory = event.target.dataset.category;

    const filteredProjects = selectedCategory === "all"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

    renderProjects(filteredProjects);

    filterButtons.forEach((btn) => {
      btn.classList.remove("active");
    });
    event.target.classList.add("active");
  });
});

// Feature: Contact form validation and live counter | Event: submit and input | Updates the character counter on every keystroke and checks name, email, and message before showing a thank-you line.
const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#visitor-name");
const emailInput = document.querySelector("#visitor-email");
const messageInput = document.querySelector("#visitor-message");
const messageCounter = document.querySelector("#message-counter");
const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const messageError = document.querySelector("#message-error");
const thankYouMessage = document.querySelector("#thank-you-message");

// Returns true when the email has text before an @ and at least one dot after it.
function hasValidEmailFormat(emailValue) {
  const atIndex = emailValue.indexOf("@");
  if (atIndex <= 0) {
    return false;
  }
  const domainPart = emailValue.slice(atIndex + 1);
  return domainPart.includes(".");
}

messageInput.addEventListener("input", () => {
  const currentLength = messageInput.value.length;
  messageCounter.textContent = `${currentLength}/200`;
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  nameError.textContent = "";
  emailError.textContent = "";
  messageError.textContent = "";

  const cleanName = nameInput.value.trim();
  const cleanEmail = emailInput.value.trim();
  const cleanMessage = messageInput.value.trim();

  let isValid = true;

  if (cleanName === "") {
    nameError.textContent = "Please enter your name.";
    isValid = false;
  }

  if (!hasValidEmailFormat(cleanEmail)) {
    emailError.textContent = "Please enter a valid email address with @ and a domain dot.";
    isValid = false;
  }

  if (cleanMessage.length < 20) {
    messageError.textContent = "Message must be at least 20 characters long.";
    isValid = false;
  }

  if (isValid) {
    contactForm.classList.add("hidden");
    thankYouMessage.classList.remove("hidden");
    thankYouMessage.textContent = `Thank you, ${cleanName}. Your message has been recorded for review.`;
  }
});

// Feature: Footer year | Event: none (runs when the page loads) | Writes the current year into the footer.
document.querySelector("#copyright-year").textContent = new Date().getFullYear();