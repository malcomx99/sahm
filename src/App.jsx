import React, { useEffect } from "react";
import homePage from "./pages/home.html?raw";
import contactPage from "./pages/contact.html?raw";
import certificationsPage from "./pages/certifications.html?raw";
import aboutPage from "./pages/about.html?raw";
import servicesPage from "./pages/services.html?raw";
import projectsPage from "./pages/projects.html?raw";
import processPage from "./pages/process.html?raw";
import legacyScript from "../script.js?raw";

function getBodyMarkup(page) {
  const body = page.match(/<body(?:\s[^>]*)?>([\s\S]*?)<\/body>/i);

  if (!body) {
    throw new Error("The page template must contain a body element.");
  }

  return body[1].replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
}

function getSectionMarkup(page, sectionId) {
  const startMatch = page.match(new RegExp(`<section\\b[^>]*\\bid=["']${sectionId}["'][^>]*>`, "i"));
  if (!startMatch) {
    throw new Error(`Missing section: ${sectionId}`);
  }

  const startIndex = startMatch.index;
  let depth = 0;
  const tagPattern = /<(\/?)section\b[^>]*>/gi;
  let match;
  tagPattern.lastIndex = startIndex;

  while ((match = tagPattern.exec(page))) {
    if (match[1]) depth -= 1;
    else depth += 1;

    if (depth === 0) {
      return page.slice(startIndex, tagPattern.lastIndex);
    }
  }

  throw new Error(`Unclosed section: ${sectionId}`);
}

function replaceStandaloneMain(pageTemplate, sectionMarkup) {
  const bodyMarkup = getBodyMarkup(pageTemplate);
  return bodyMarkup.replace(/<main\b[^>]*>[\s\S]*?<\/main>/i, `<main>${sectionMarkup}</main>`);
}

export default function App() {
  const isContactPage = window.location.pathname.endsWith("/contact.html");
  const isCertificationsPage = window.location.pathname.endsWith("/certifications.html");
  const isAboutPage = window.location.pathname.endsWith("/about.html");
  const isServicesPage = window.location.pathname.endsWith("/services.html");
  const isProjectsPage = window.location.pathname.endsWith("/projects.html");
  const isProcessPage = window.location.pathname.endsWith("/process.html");
  let page = isCertificationsPage
    ? certificationsPage
    : isContactPage
      ? contactPage
      : isAboutPage
        ? aboutPage
        : isServicesPage
          ? servicesPage
          : isProjectsPage
                ? projectsPage
                : isProcessPage
                  ? processPage
            : homePage;

  if (isServicesPage) {
    page = replaceStandaloneMain(servicesPage, getSectionMarkup(homePage, "services"))
      .replace(/href="#projects"/g, 'href="projects.html"');
  } else if (isProjectsPage) {
    page = replaceStandaloneMain(projectsPage, getSectionMarkup(homePage, "projects"))
      .replace(/href="#contact"/g, 'href="contact.html"');
  } else {
    page = getBodyMarkup(page);
  }

  useEffect(() => {
    document.body.classList.toggle("project-intake-page", isContactPage);

    const script = document.createElement("script");
    script.textContent = legacyScript;
    document.body.appendChild(script);

    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target) {
        window.setTimeout(() => target.scrollIntoView({ block: "start" }), 900);
      }
    }

    return () => {
      script.remove();
      document.body.classList.remove("project-intake-page");
    };
  }, [isContactPage]);

  return <div dangerouslySetInnerHTML={{ __html: page }} />;
}
