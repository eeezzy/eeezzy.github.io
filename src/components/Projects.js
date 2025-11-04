import { useState, useEffect } from 'react';
import FadeInSection from './FadeInSection';
import gitImg from '../assets/git-logo.png';
import spamImg from '../assets/proj_spam.png';
import pacmanImg from '../assets/pacman-logo.png';
import projDigitLogo from '../assets/proj_digit_logo.jpg';
import projEncLogo from '../assets/proj_enc_logo.jpg';
import ocrGumsooLogo from '../assets/ocr_gumsoo_logo.png';
import gesturePong from '../assets/gesture_pong.png';
import spaceMyPdfLogo from '../assets/spacemypdf_logo.png';
import goStopLogo from '../assets/gostop_logo.png';

function Projects() {
  const projectsData = [
    {
      title: "Digit/Language Classification Model",
      summary: "A model that classifies handwritten digits and identifies 5 languages",
      detail: 
        `This model was developed as a part of my coursework at UC Berkeley. It was my first application to machine learning.
        
        I trained a convolutional neural network (CNN) on the MNIST dataset for digit recognition. Using matplotlib and GUI, I was able to visualize how convolution and pooling layers helped achieve high accuracy.
        
        I also built a recurrent neural network (RNN) to classify 5 languages(English, Spanish, Finnish, Dutch, Polish), based on character-level input. The model was able to handle variable-lengthed words and identify the languages effectively.

        Throughout the project, I learned how to use machine learning tools, as well as how to apply them to real-world problems.

        🔍 Key skills: CNN, RNN, Text & Image Classification, Model Evaluation
      `,
      tech: ["Python", "PyTorch", "Scikit-learn"],
      thumbnail: projDigitLogo,
      link: "https://gitfront.io/r/eeeezzzz/m85CU8XmchtH/Portfolio/tree/Digit_Language_Classification/",
      date: "11/2024 - 12/2024"
    },
    {
      title: "Gitlet",
      summary: "Java-based version control system that mimics Git",
      detail: 
        `I built a Java-based version control system that replicates core Git functions from scratch.

        Through this project, I implemented features like commit, branch, checkout, merge, and log. One of the key challenges was designing an immutable commit tree using SHA-1 hashing and Java serialization, so that the system could persist file snapshots and support versioning across executions.

        To ensure data integrity and efficiency, I focused on building a content-addressable storage system and managing files safely through low-level file I/O. 

        This project deepened my understanding of how Git actually works under the hood, including how commits are stored, retrieved, and connected in a DAG. Completing this project helped me to get used to Git and its functions.

        🔍 Key skills: Version Control Logic, Data Structure Design, Hashing, Serialization, File Persistence
      `,
      tech: ["Java"],
      thumbnail: gitImg,
      link: "https://gitfront.io/r/eeeezzzz/m85CU8XmchtH/Portfolio/tree/Gitlet/",
      date: "07/2023"
    },
    {
      title: "Spam/Ham Classifier",
      summary: "A model that can classify your spam emails",
      detail: 
        `This project introduced me to statistical modeling and the fundamentals of building a text classification pipeline.

        I developed a logistic regression model to classify emails as spam or ham by engineering features such as word presence, punctuation count, capitalization ratio, and message length. Rather than relying on complex machine learning models, I focused on crafting informative features and interpreting how they influenced predictions.

        To improve performance, I applied preprocessing techniques, analyzed feature correlations, and evaluated the model using cross-validation and ROC curves. Through this process, I gained a deeper understanding of how simple statistical models can still produce strong results with the right features—achieving over 87% training accuracy.

        Throughout the project, I learned how to apply statistical modeling to real-world problems.

        🔍 Key skills: Logistic Regression, Feature Engineering, Text Classification, Model Evaluation, ROC Analysis
      `,
      tech: ["Python", "Scikit-learn", "Pandas", "Numpy", "Matplotlib"],
      thumbnail: spamImg,
      link: "https://gitfront.io/r/eeeezzzz/m85CU8XmchtH/Portfolio/blob/Spam_Ham_Classifier.ipynb",
      date: "11/2023"
    },
    {
      title: "Pacman AI",
      summary: "A suite of foundational AI techniques to play Pac-Man",
      detail: 
        `This project was a part of my coursework at UC Berkeley. I built intelligent agents that play Pacman using foundational AI techniques.

        First, I implemented classical search algorithms like DFS, BFS, uniform cost search, and A* search to navigate through the maze. 
        
        Next, I modeled Pacman as a multi-agent game and implemented both minimax and expectimax agents that could reason about uncertain outcomes and opponent moves. 
        
        In addition, I implemented value iteration and Q-learning to help Pacman learn optimal policies through interaction. 
        
        Last but not least, I implemented forward algorithm and particle filtering to allow Pacman to track hiddeen ghosts based on noisy distance observations with probabilistic inference using Bayes Nets and Hidden Markov Models. 
      
        🔍 Key skills: Search Algorithms, Adversarial Agents, Reinforcement Learning, Value Functions, Probabilistic Inference, Markov Decision Processes
      `,
      tech: ["Python"],
      thumbnail: pacmanImg,
      link: "https://gitfront.io/r/eeeezzzz/m85CU8XmchtH/Portfolio/tree/Pacman/",
      date: "09/2024 - 12/2024"
    },
    {
      title: "Encrypted File Sharing System",
      summary: "A secure, Git-like file sharing system with cryptographic access control",
      detail: 
        `In this project, I implemented a secure, Git-like file sharing system from scratch in Go, focusing on confidentiality, integrity, and access control.

        The system allows users to store files securely, share them with others via cryptographic invitations, and revoke access when needed. I implemented core cryptographic primitives including symmetric encryption (AES), asymmetric encryption (RSA), HMAC-based authentication, digital signatures, and Argon2 password-based key derivation.

        To maintain statelessness, all user and file metadata was stored client-side using UUIDs and serialized securely. I also designed a revocation mechanism that ensures removed users can no longer read updated files—even if they had access before.

        🔍 Key skills: Secure System Design, Access Control, Cryptography (AES, RSA, HMAC), Key Management, Revocation, File Sharing Protocols
      `,
      tech: ["Go", "JSON"],
      thumbnail: projEncLogo,
      link: "",
      date: "02/2025 - 04/2025"
     },
     {
      title: "OCR Inspection Tool",
      summary: "A web-based application for viewing and annotating OCR results from images",
      detail: 
        `I developed a web-based application for viewing and annotating OCR (Optical Character Recognition) results from images with bounding box annotations. This project was built to help engineers efficiently review and validate OCR results across multiple projects.
        
        The application features a Flask backend that serves OCR data and a responsive frontend built with HTML, CSS, and JavaScript. The system supports a multi-tab structure (P1, P2, P3, P4) for organizing different projects, where users can browse through images and their corresponding OCR results.
        
        Key features include:
        - Interactive image viewer with bounding box highlighting
        - OCR text display for each annotation with accuracy metrics
        - Note-taking system for both individual annotations and whole images
        - Real-time synchronization of notes to server
        - Zoom functionality for detailed annotation review
        - State persistence to maintain user position across sessions
        - Support for Korean text and special characters in filenames
        
        The application automatically loads and displays OCR results, allowing users to add notes that are saved to a \`notes/\` folder.
        
        🔍 Key skills: Web Development, OCR Processing, Data Visualization, File Management, User Interface Design, Flask Backend, JavaScript Frontend, Real-time Data Synchronization`,
      tech: ["Python", "Flask", "JavaScript", "HTML", "CSS"],
      thumbnail: ocrGumsooLogo,
      link: "https://gitfront.io/r/eeeezzzz/DtZ3oMTcXTQ2/ocr_inspection_tool/",
      date: "05/2025 - 08/2025"
    },
    {
      title: "GesturePong",
      summary: "A game that uses gesture recognition to play traditional pong game",
      detail: 
        `Developed a Pong-inspired game using MediaPipe, OpenCV, and PyGame, where hand gestures control gameplay. 

        Implemented gesture mapping (PALM = pause, PEACE = theme switch, FIST = slow-motion) and paddle movement via hand tracking. 

        Added collision detection, score scaling, power-up effects, and an AR mode overlaying the game on live camera feed.

        🔍 Key skills: Real-time CV, gesture recognition, 2D game physics, AR overlay
      `,
      tech: ["Python", "PyGame", "MediaPipe", "OpenCV"],
      thumbnail: gesturePong,
      link: "https://github.com/eeezzy/GesturePong",
      date: "08/2025 - 09/2025"
    },
    {
      title: "SpaceMyPDF",
      summary: "A Jupyter Notebook tool that adds note-taking space beside any PDF",
      detail: 
        `SpaceMyPDF is a custom Jupyter Notebook utility I built to create writable space next to any PDF. 
        It was inspired by an existing web app (https://www.spacemypdf.com/). The website suddently required login, so I decided to make a lightweight, open alternative.
    
        The notebook automatically processes a given PDF, generating a new version with a customizable note section beside each page. This makes it ideal for academic reading, digital annotation, 
        or lecture note-taking workflows.
    
        🧩 Key skills: PDF & Image Processing
        `,
      tech: ["Python", "pdf2image", "img2pdf", "ipywidgets", "Jupyter Notebook"],
      thumbnail: spaceMyPdfLogo,
      link: "https://github.com/eeezzy/SpaceMyPdf",
      date: "10/2025"
    }, 
    {
      title: "GoStop Score Calculator",
      summary: "A web application for calculating and tracking scores in GoStop card game",
      detail: 
        `I often play Korean traditional card game GoStop with my friends, but I couldn't find a web app or AppStore app to help calculate game scores - only Android apps existed. So I built my own.
    
        This is a React-based web application that helps players track scores throughout multiple rounds of GoStop. The app handles player management, round-by-round score input, special rules like "Nagari" (no points win), and automatically calculates final settlements.
    
        Features include support for 2-4 players, automatic participant tracking, gwang count tracking, first bul player selection, and a comprehensive game results screen with detailed statistics. The interface is bilingual (Korean/English).
    
        🔍 Key skills: React, State Management, UI/UX Design, Responsive Layout
      `,
      tech: ["React", "JavaScript", "CSS", "Vite"],
      thumbnail: goStopLogo,
      link: "https://gostopcalculator.netlify.app/",
      date: "09/2025 - 10/2025"
    },
  ];

  // 날짜를 파싱하여 정렬하는 함수
  const parseDate = (dateStr) => {
    // "MM/YYYY - MM/YYYY" 또는 "MM/YYYY" 형식 처리
    const parts = dateStr.split(' - ');
    const endDate = parts[parts.length - 1]; // 끝나는 날짜 사용
    const [month, year] = endDate.split('/');
    return new Date(parseInt(year), parseInt(month) - 1); // 월은 0부터 시작
  };

  // 날짜 기준으로 내림차순 정렬 (최신순)
  const projects = projectsData.sort((a, b) => parseDate(b.date) - parseDate(a.date));

  const [selected, setSelected] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [cameFromAllProjects, setCameFromAllProjects] = useState(false);

  const maxProjectsPerView = 3;
  const totalSlides = Math.ceil(projects.length / maxProjectsPerView);
  const showNavigation = projects.length > maxProjectsPerView;

  const visibleProjects = projects.slice(
    currentSlide * maxProjectsPerView,
    (currentSlide + 1) * maxProjectsPerView
  );

  useEffect(() => {
    document.body.style.overflow = (selected !== null || showAllProjects) ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [selected, showAllProjects]);

  // 키보드 네비게이션 추가
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selected === null) return;
      
      switch (e.key) {
        case 'ArrowLeft':
          e.preventDefault();
          if (projects.length >= 3 && selected > 0) {
            setSelected(selected - 1);
          }
          break;
        case 'ArrowRight':
          e.preventDefault();
          if (projects.length >= 3 && selected < projects.length - 1) {
            setSelected(selected + 1);
          }
          break;
        case 'Escape':
          e.preventDefault();
          setSelected(null);
          if (cameFromAllProjects) {
            setShowAllProjects(true);
            setCameFromAllProjects(false);
          }
          break;
        default:
          break;
      }
    };

    if (selected !== null) {
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [selected, projects.length, cameFromAllProjects]);

  // 모든 프로젝트 모달
  const allProjectsModal = showAllProjects && (
    <div className="fixed top-0 left-0 w-screen h-screen z-50 bg-white dark:bg-gray-900 text-gray-800 dark:text-white overflow-y-auto">
      <button
        className="absolute top-6 right-8 text-3xl text-gray-500 hover:text-black dark:hover:text-white z-50"
        onClick={() => setShowAllProjects(false)}
        aria-label="Close"
      >
        &times;
      </button>

      <div className="w-full max-w-6xl mx-auto px-6 py-20">
        <h3 className="text-4xl font-bold mb-8 text-center">All Projects</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <button
              key={i}
              onClick={() => {
                setSelected(i);
                setShowAllProjects(false);
                setCameFromAllProjects(true);
              }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-md transition-transform duration-300 hover:scale-105 block w-full focus:outline-none group overflow-hidden text-left"
            >
              <div className="relative w-full aspect-[4/3] overflow-hidden bg-white rounded-t-xl">
                <div className="absolute inset-0 bg-white rounded-t-xl"></div>
                <img
                  src={p.thumbnail}
                  alt={p.title}
                  className={`relative w-full h-full rounded-t-xl ${
                    p.title === "Gitlet" ? "object-contain scale-75" : "object-cover"
                  } object-center`}
                />
                <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-sm text-white bg-black bg-opacity-50 px-2 py-1 rounded">
                    💡 Click for details
                  </p>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white text-center mb-2">
                  {p.title}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 text-center mb-2">
                  {p.date}
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-300 text-center leading-relaxed line-clamp-2">
                  {p.summary}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const modal = selected !== null && (
    <div className="fixed top-0 left-0 w-screen h-screen z-50 bg-white dark:bg-gray-900 text-gray-800 dark:text-white overflow-y-auto">
      <button
        className="absolute top-6 right-8 text-3xl text-gray-500 hover:text-black dark:hover:text-white z-50"
        onClick={() => {
          setSelected(null);
          if (cameFromAllProjects) {
            setShowAllProjects(true);
            setCameFromAllProjects(false);
          }
        }}
        aria-label="Close"
      >
        &times;
      </button>

      {/* 좌우 네비게이션 버튼 (3개 이상일 때만 표시) */}
      {projects.length >= 3 && (
        <>
          {selected > 0 && (
            <button
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-4xl text-gray-500 hover:text-black dark:hover:text-white z-50 bg-white dark:bg-gray-800 rounded-full w-12 h-12 flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200"
              onClick={() => setSelected(selected - 1)}
              aria-label="Previous project"
            >
              ‹
            </button>
          )}
          {selected < projects.length - 1 && (
            <button
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-4xl text-gray-500 hover:text-black dark:hover:text-white z-50 bg-white dark:bg-gray-800 rounded-full w-12 h-12 flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200"
              onClick={() => setSelected(selected + 1)}
              aria-label="Next project"
            >
              ›
            </button>
          )}
        </>
      )}

      <div className="w-full max-w-4xl mx-auto px-6 py-20">
        {/* 헤더 섹션: 이미지, 제목, 요약, GitHub 링크 */}
        <div className="flex items-start gap-6 mb-8">
          {/* 프로젝트 썸네일 */}
          <div className="w-1/3">
            <img
              src={projects[selected].thumbnail}
              alt={projects[selected].title}
              className="w-full h-auto object-contain rounded-lg"
            />
          </div>
          
          {/* 제목과 요약 */}
          <div className="w-2/3">
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              {projects[selected].title}
            </h3>
            <p className="text-base text-gray-600 dark:text-gray-300 mb-4">
              {projects[selected].summary}
            </p>
            
            {/* GitHub 링크 버튼 */}
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Links</span>
              <a
                href={projects[selected].link}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-black rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors"
              >
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
        
        {/* Description 박스 */}
        <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-6 mb-8">
          <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Description</h4>
          <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line">
            {projects[selected].detail}
          </p>
        </div>
        
        {/* Tech Stack */}
        <div>
          <div className="flex flex-wrap gap-3">
            {projects[selected].tech.map((t, j) => (
              <span
                key={j}
                className="px-4 py-2 bg-gray-100 dark:bg-gray-800 text-sm font-medium rounded-full"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <FadeInSection>
        <section id="projects" className="py-20 px-4 max-w-6xl mx-auto text-center bg-white dark:bg-gray-900">
          <div className="relative mb-10">
            <h2 className="text-5xl font-bold text-center">Projects</h2>
            <button
              onClick={() => setShowAllProjects(true)}
              className="absolute right-0 top-1/2 transform -translate-y-1/2 inline-flex items-center px-3 py-2 rounded-lg transition-colors duration-200 font-medium text-sm"
              style={{
                backgroundColor: '#1B3C53',
                color: '#F9F3EF'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#456882';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = '#1B3C53';
              }}
            >
              View All
              <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>
          
          {/* 프로젝트 카드 컨테이너 */}
          <div className="relative">
            {/* 좌우 네비게이션 버튼 */}
            {showNavigation && (
              <>
                {currentSlide > 0 && (
                  <button
                    className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 z-10 bg-white dark:bg-gray-800 rounded-full w-12 h-12 flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white"
                    onClick={() => {
                      if (!isAnimating) {
                        setIsAnimating(true);
                        setCurrentSlide(currentSlide - 1);
                        setTimeout(() => setIsAnimating(false), 300);
                      }
                    }}
                    aria-label="Previous projects"
                  >
                    ‹
                  </button>
                )}
                {currentSlide < totalSlides - 1 && (
                  <button
                    className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 z-10 bg-white dark:bg-gray-800 rounded-full w-12 h-12 flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white"
                    onClick={() => {
                      if (!isAnimating) {
                        setIsAnimating(true);
                        setCurrentSlide(currentSlide + 1);
                        setTimeout(() => setIsAnimating(false), 300);
                      }
                    }}
                    aria-label="Next projects"
                  >
                    ›
                  </button>
                )}
              </>
            )}

            {/* 프로젝트 카드 그리드 */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleProjects.map((p, i) => {
                const globalIndex = currentSlide * maxProjectsPerView + i;
                return (
                  <button
                    key={globalIndex}
                    onClick={() => setSelected(globalIndex)}
                    className={`bg-white dark:bg-gray-800 rounded-xl shadow-md transition-all duration-300 ease-in-out hover:scale-105 block w-full focus:outline-none group overflow-hidden ${
                      isAnimating ? 'opacity-50 scale-95' : ''
                    }`}
                  >
                    <div className="relative w-full aspect-[4/3] overflow-hidden bg-white rounded-t-xl">
                      <div className="absolute inset-0 bg-white rounded-t-xl"></div>
                      <img
                        src={p.thumbnail}
                        alt={p.title}
                        className={`relative w-full h-full rounded-t-xl ${
                          p.title === "Gitlet" ? "object-contain scale-75" : "object-cover"
                        } object-center`}
                      />
                      <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <p className="text-sm text-white bg-black bg-opacity-50 px-2 py-1 rounded">
                          💡 Click for details
                        </p>
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="text-lg font-semibold text-gray-800 dark:text-white text-center mb-2">
                        {p.title}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400 text-center mb-2">
                        {p.date}
                      </p>
                      <p className="text-xs text-gray-600 dark:text-gray-300 text-center leading-relaxed line-clamp-2">
                        {p.summary}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* 모달들은 섹션 밖에 위치 */}
      {modal}
      {allProjectsModal}
    </>
  );
}

export default Projects;
