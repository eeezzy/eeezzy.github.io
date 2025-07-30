import { useState, useEffect } from 'react';
import FadeInSection from './FadeInSection';
import digitImg from '../assets/proj_digit.png'; 
import gitImg from '../assets/git-logo.png';
import spamImg from '../assets/proj_spam.png';
import pacmanImg from '../assets/pacman-logo.png';

function Projects() {
  const projects = [
    {
      title: "Digit/Language Classification Model",
      detail: 
        `Developed classification models for both image and text data using PyTorch and Scikit-learn.

        Trained a CNN on the MNIST dataset for digit recognition, achieving high accuracy through convolutional and pooling layers.
        Built an RNN for language identification, processing variable-length words to classify among five languages.
        Also implemented a logistic regression model for spam detection using custom text features and evaluated using ROC and AUC metrics.

        Applied preprocessing, hyperparameter tuning, and model validation techniques across all tasks.

        🔍 Key skills: CNN, RNN, Logistic Regression, Text & Image Classification, Model Evaluation
      `,
      tech: ["Python", "PyTorch", "Scikit-learn"],
      image: digitImg,
      link: "https://gitfront.io/r/eeeezzzz/m85CU8XmchtH/Portfolio/tree/Digit_Language_Classification/",
      date: "11/2024 - 12/2024"
    },
    {
      title: "Gitlet",
      detail: 
        `Implemented a Java-based version control system that mimics core Git features including commit, branching, checkout, merge, and logging. 
      
        Designed an immutable commit tree using SHA-1 hashing and Java serialization to persist snapshots and support operations across executions. 
        Focused on data structure design, content-addressable storage, and safe file system manipulation.

        🔍 Key skills: Data Structure Design, Version Control, Hashing, Serialization, File Persistence
      `,
      tech: ["Java", "Serialization", "SHA-1", "File I/O"],
      image: gitImg,
      link: "https://gitfront.io/r/eeeezzzz/m85CU8XmchtH/Portfolio/tree/Gitlet/",
      date: "07/2023"
    },
    {
      title: "Spam/Ham Classifier",
      detail: 
        `Built a logistic regression model to classify emails as spam or ham using feature engineering, word presence, punctuation count, capitalization ratio, and message length. 
      
        Improved model accuracy through cross-validation, correlation analysis, and ROC evaluation. 
        Achieved over 87% training accuracy with robust preprocessing and feature selection.

        🔍 Key skills: Logistic Regression, Feature Engineering, Text Classification, Model Evaluation, ROC Analysis
      `,
      tech: ["Python", "Scikit-learn", "Pandas", "Numpy", "Matplotlib"],
      image: spamImg,
      link: "https://gitfront.io/r/eeeezzzz/m85CU8XmchtH/Portfolio/blob/Spam_Ham_Classifier.ipynb",
      date: "11/2023"
    },
    {
      title: "Pacman AI",
      detail: 
        `Completed a suite of foundational AI projects covering search algorithms, adversarial agents, probabilistic reasoning, and reinforcement learning.

        Implemented agents that navigate mazes, play Pacman strategically, perform probabilistic inference, and learn from interaction using Q-learning and value iteration.

        🔍 Key skills: Pathfinding, Game AI, Probabilistic Modeling, MDPs, Reinforcement Learning
      `,
      tech: ["Python", "A* Search", "Minimax", "Bayesian Inference", "Q-learning"],
      image: pacmanImg,
      link: "https://gitfront.io/r/eeeezzzz/m85CU8XmchtH/Portfolio/tree/Pacman/",
      date: "09/2024 - 12/2024"
    }
  ];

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
                  src={p.image}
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
                <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
                  {p.date}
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

      <div className="w-full max-w-6xl mx-auto px-6 py-20">
        <h3 className="text-4xl font-bold mb-8 text-center">{projects[selected].title}</h3>
        
        <div className="flex flex-col lg:flex-row gap-8">
          {/* 왼쪽: 이미지 */}
          <div className="lg:w-1/2">
            <img
              src={projects[selected].image}
              alt={projects[selected].title}
              className="w-full max-h-[500px] object-contain rounded-lg"
            />
          </div>
          
          {/* 오른쪽: 텍스트 내용 */}
          <div className="lg:w-1/2">
            <p className="text-lg whitespace-pre-line mb-6">{projects[selected].detail}</p>
            <div className="flex flex-wrap gap-2 mb-6">
              {projects[selected].tech.map((t, j) => (
                <span
                  key={j}
                  className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-sm font-medium rounded-full"
                >
                  {t}
                </span>
              ))}
            </div>
            <a
              href={projects[selected].link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-2 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
            >
              View on GitHub
            </a>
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
                        src={p.image}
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
                      <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
                        {p.date}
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