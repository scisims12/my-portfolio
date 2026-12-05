import React, { useState } from "react";
import { useSelector } from "react-redux";
import { motion, useReducedMotion } from "framer-motion";
import ProjectCard from "./ProjectCard";

const projects = [
  {
    title: "Mixify",
    subtitle: "Open-Source Android Music App",
    description:
      "An Android music app I maintain and extend with Kotlin and Jetpack Compose. Mixify brings together synced lyrics, offline listening, playlist management and Listen Together rooms. My enhancements include a custom lock-screen player with lyrics, room-sharing links and UI refinements.",
    tags: ["Android", "Kotlin", "Jetpack Compose", "Synced Lyrics", "Listen Together"],
    image: "/mixify-cover.jpg",
    liveDemo: "/mixify.html",
    website: "https://mixify.co.in/",
    liveDemoLabel: "Visit Mixify",
    liveDemoDescription: "Read about the app, features and development",
    githubRepo: "https://github.com/scisims12/Mixify",
    projectColor: "#00836E",
  },
  {
    title: "Mixify Web Player",
    subtitle: "Browser-Based Music Experience",
    description:
      "A web music player I develop and maintain with a Spotify-inspired interface, music discovery, playlists, recently played tracks and a compact playback bar. It brings Mixify's listening experience to the browser, including a Listen Together entry point.",
    tags: ["Web App", "JavaScript", "Music Discovery", "Playlists", "Listen Together"],
    image: "/mixify-web-player-preview.jpg",
    liveDemo: "/mixify-web.html",
    website: "https://music.mixify.co.in/home",
    liveDemoLabel: "Explore Mixify Web Player",
    liveDemoDescription: "Real interface preview, features and live player",
    githubRepo: "",
    projectColor: "#0BBF9A",
  },
  {
    title: "Watchify",
    subtitle: "Real-Time Watch Party Platform",
    description:
      "A responsive watch-party web app I built with Node.js, Express, and Socket.IO. Watchify lets friends watch videos in sync with live chat, private rooms, host controls, a shared queue, Google Drive streaming, automatic audio compatibility, and multi-language soundtrack selection.",
    tags: ["Node.js", "Express", "Socket.IO", "Google Drive", "FFmpeg", "Real-Time Sync"],
    image: "/watchify-cover.jpg",
    liveDemo: "/watchify.html",
    website: "https://watchify.mixify.co.in/",
    liveDemoLabel: "Explore Watchify Project",
    liveDemoDescription: "Discover the features, technology and live website",
    githubRepo: "https://github.com/scisims12/watchify",
    projectColor: "#5865F2",
  },
  {
    title: "Children Choice Books",
    subtitle: "Website, Hosting & Database Management",
    description:
      "The website for Children Choice Publication, an educational publishing house. My work covers website and content updates, hosting and server administration through cPanel & WHM, and maintenance of the underlying MySQL database.",
    tags: ["Softr", "cPanel", "WHM", "CloudLinux", "MySQL", "phpMyAdmin"],
    image: "/children-choice-portfolio-banner.jpg",
    liveDemo: "/children-choice-books.html",
    website: "https://www.childrenchoicebooks.com/",
    liveDemoLabel: "View Project",
    liveDemoDescription: "Explore the website and my work",
    githubRepo: "",
    projectColor: "#2563eb",
  },

];

const ambientOrbs = [
  { left: "8%", top: "8%", size: 270, x: 45, y: -25, duration: 28 },
  { left: "75%", top: "38%", size: 220, x: -35, y: 45, duration: 34 },
  { left: "14%", top: "76%", size: 310, x: 25, y: -40, duration: 30 },
  { left: "80%", top: "85%", size: 230, x: -25, y: 20, duration: 31 },
];

function ProjectTimeline() {
  const { themeColors } = useSelector((state) => state.themeReducer);
  const [hoveredProject, setHoveredProject] = useState(null);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative pt-10 pb-20 md:pt-12 md:pb-24 overflow-hidden"
      style={{ backgroundColor: themeColors.bg }}>
      <div className="hidden md:block absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {projects.map((project, index) => {
          const orb = ambientOrbs[index];
          return (
            <motion.div
              key={project.title}
              className="absolute rounded-full opacity-10"
              style={{
                backgroundColor: project.projectColor,
                width: orb.size,
                height: orb.size,
                left: orb.left,
                top: orb.top,
                filter: "blur(60px)",
              }}
              animate={prefersReducedMotion ? undefined : { x: [0, orb.x], y: [0, orb.y] }}
              transition={prefersReducedMotion ? undefined : {
                duration: orb.duration,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut",
              }}
            />
          );
        })}
      </div>

      <div className="max-w-screen-xl mx-auto px-5 sm:px-8 relative z-10">
        <div className="max-w-3xl mx-auto mb-16 md:mb-20 text-center">
          <p className="text-xs uppercase tracking-[0.25em] font-semibold mb-5"
            style={{ color: themeColors.primaryColor }}>Selected work / 01—04</p>
          <h2 id="projects-title" className="text-4xl md:text-5xl font-bold tracking-tight"
            style={{ color: themeColors.text }}>
            A look <span style={{ color: themeColors.primaryColor }}>under the hood.</span>
          </h2>
          <p className="mt-5 text-base md:text-lg leading-relaxed" style={{ color: themeColors.summeryText }}>
            Different products, one approach: thoughtful interfaces backed by the systems that make them work.
            Open a case study to see the project, technologies and links.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {["Android & music", "Browser music", "Real-time web", "Publishing infrastructure"].map((label) => (
              <span key={label} className="px-3 py-1.5 rounded-full text-xs font-semibold"
                style={{ color: themeColors.summeryText, backgroundColor: themeColors.cardBg, border: "1px solid " + themeColors.border }}>
                {label}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-8 lg:space-y-12">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              isHovered={hoveredProject === index}
              setHoveredProject={setHoveredProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProjectTimeline;
