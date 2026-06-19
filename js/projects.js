(function () {
  let activeFilter = "all";

  function getLanguage() {
    return localStorage.getItem("raihan-portfolio-language") || "id";
  }

  function getProjectData() {
    const translations = window.portfolioTranslations || {};
    const language = getLanguage();
    return translations[language] ? translations[language].projects : translations.id.projects;
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function renderFilters() {
    const filterContainer = document.getElementById("projectFilters");
    if (!filterContainer) return;

    const data = getProjectData();
    const order = ["all", "website", "javascript", "uiux", "program"];

    filterContainer.innerHTML = order.map(function (key) {
      const isActive = key === activeFilter;
      return (
        '<button class="filter-button glowable ' + (isActive ? "active" : "") + '" type="button" data-filter="' + key + '" aria-pressed="' + isActive + '">' +
        escapeHtml(data.filters[key]) +
        "</button>"
      );
    }).join("");
  }

  function projectMatches(project) {
    return activeFilter === "all" || project.categories.includes(activeFilter);
  }

  function createProjectCard(project, labels) {
    const tags = project.tech.map(function (tag) {
      return '<span class="tag">' + escapeHtml(tag) + "</span>";
    }).join("");

    return (
      '<article class="project-card reveal glowable" data-project-card="' + escapeHtml(project.id) + '">' +
        '<img class="project-image" src="' + escapeHtml(project.image) + '" alt="' + escapeHtml(project.title) + '">' +
        '<div class="project-card-body">' +
          '<h3>' + escapeHtml(project.title) + "</h3>" +
          '<p>' + escapeHtml(project.description) + "</p>" +
          '<div class="tag-list">' + tags + "</div>" +
          '<div class="card-actions">' +
            '<button class="link-button glowable" type="button" data-action="details" data-project-id="' + escapeHtml(project.id) + '">' + escapeHtml(labels.details) + "</button>" +
            '<button class="' + (project.liveUrl ? "link-button" : "disabled-button") + '" type="button" data-action="live" data-project-id="' + escapeHtml(project.id) + '" aria-disabled="' + (!project.liveUrl) + '">' + escapeHtml(project.liveUrl ? labels.liveDemo : labels.comingSoon) + "</button>" +
            '<button class="' + (project.githubUrl ? "link-button" : "disabled-button") + '" type="button" data-action="github" data-project-id="' + escapeHtml(project.id) + '" aria-disabled="' + (!project.githubUrl) + '">' + escapeHtml(project.githubUrl ? labels.github : labels.comingSoon) + "</button>" +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  function renderProjectGrid() {
    const grid = document.getElementById("projectGrid");
    if (!grid) return;

    const data = getProjectData();
    const visibleProjects = data.items.filter(projectMatches);

    if (!visibleProjects.length) {
      grid.innerHTML = '<div class="empty-state"><h3>' + escapeHtml(data.labels.noProjects) + "</h3></div>";
      return;
    }

    grid.innerHTML = visibleProjects.map(function (project) {
      return createProjectCard(project, data.labels);
    }).join("");

    if (window.observePortfolioReveals) {
      window.observePortfolioReveals();
    }
  }

  function findProject(projectId) {
    return getProjectData().items.find(function (project) {
      return project.id === projectId;
    });
  }

  function openProjectModal(project) {
    const data = getProjectData();
    const labels = data.labels;
    const techTags = project.tech.map(function (tag) {
      return '<span class="tag">' + escapeHtml(tag) + "</span>";
    }).join("");

    const html = (
      '<img class="modal-hero" src="' + escapeHtml(project.image) + '" alt="' + escapeHtml(project.title) + '">' +
      '<h2 id="modalTitle">' + escapeHtml(project.title) + "</h2>" +
      '<p>' + escapeHtml(project.description) + "</p>" +
      '<ul class="modal-list">' +
        '<li><strong>' + escapeHtml(labels.purpose) + '</strong><p>' + escapeHtml(project.purpose) + "</p></li>" +
        '<li><strong>' + escapeHtml(labels.challenge) + '</strong><p>' + escapeHtml(project.challenge) + "</p></li>" +
        '<li><strong>' + escapeHtml(labels.learned) + '</strong><p>' + escapeHtml(project.learned) + "</p></li>" +
      "</ul>" +
      '<h3>' + escapeHtml(labels.tech) + "</h3>" +
      '<div class="tag-list">' + techTags + "</div>" +
      '<div class="card-actions">' +
        '<button class="' + (project.liveUrl ? "link-button" : "disabled-button") + '" type="button" data-modal-project-link="' + escapeHtml(project.id) + '" data-link-type="live" aria-disabled="' + (!project.liveUrl) + '">' + escapeHtml(project.liveUrl ? labels.liveDemo : labels.comingSoon) + "</button>" +
        '<button class="' + (project.githubUrl ? "link-button" : "disabled-button") + '" type="button" data-modal-project-link="' + escapeHtml(project.id) + '" data-link-type="github" aria-disabled="' + (!project.githubUrl) + '">' + escapeHtml(project.githubUrl ? labels.github : labels.comingSoon) + "</button>" +
      "</div>"
    );

    if (window.portfolioModal) {
      window.portfolioModal.open(html);
    }
  }

  function handleProjectLink(project, linkType) {
    const url = linkType === "live" ? project.liveUrl : project.githubUrl;
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }

    if (window.showPortfolioToast) {
      const translations = window.portfolioTranslations || {};
      const language = getLanguage();
      const controls = translations[language] ? translations[language].controls : translations.id.controls;
      window.showPortfolioToast(controls.comingSoon);
    }
  }

  function handleFilterClick(event) {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    activeFilter = button.dataset.filter;
    renderFilters();
    renderProjectGrid();
  }

  function handleProjectClick(event) {
    const projectButton = event.target.closest("[data-project-id]");
    const modalLink = event.target.closest("[data-modal-project-link]");

    if (modalLink) {
      const project = findProject(modalLink.dataset.modalProjectLink);
      if (project) {
        handleProjectLink(project, modalLink.dataset.linkType);
      }
      return;
    }

    if (!projectButton) return;

    const project = findProject(projectButton.dataset.projectId);
    if (!project) return;

    if (projectButton.dataset.action === "details") {
      openProjectModal(project);
      return;
    }

    handleProjectLink(project, projectButton.dataset.action);
  }

  function renderProjects() {
    renderFilters();
    renderProjectGrid();
  }

  document.addEventListener("DOMContentLoaded", function () {
    const filterContainer = document.getElementById("projectFilters");
    const grid = document.getElementById("projectGrid");
    const modal = document.getElementById("detailModal");

    if (filterContainer) {
      filterContainer.addEventListener("click", handleFilterClick);
    }

    if (grid) {
      grid.addEventListener("click", handleProjectClick);
    }

    if (modal) {
      modal.addEventListener("click", handleProjectClick);
    }

    renderProjects();
  });

  window.addEventListener("languagechange", renderProjects);
  window.renderProjects = renderProjects;
})();
