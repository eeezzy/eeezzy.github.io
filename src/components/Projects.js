import { useState, useEffect } from 'react';
import FadeInSection from './FadeInSection';
import profilePic from '../assets/profile.jpg'; // 예시 이미지

function Projects() {
  const projects = [
    {
      title: "Spam Classifier",
      description: "Built a logistic regression spam/ham classifier using feature engineering and ROC curves.",
      detail: `
        This project involved building a spam classifier using logistic regression. I engineered features from email text and evaluated the model using ROC curves.

        The core idea was to identify whether a message is spam or ham based on linguistic and structural features. I used the presence of common spam keywords, punctuation ratios, capitalization patterns, and message lengths as features.

        The dataset consisted of thousands of real-world SMS messages. After preprocessing and splitting the data, I trained the logistic regression model and achieved a high AUC score. I also experimented with different feature combinations and cross-validation strategies.

        In addition to model training, I visualized performance metrics such as the ROC curve, confusion matrix, and feature importances. These helped me evaluate and interpret the model behavior.

        To further validate generalization, I tested the classifier on a holdout set with unseen data. The model maintained consistent accuracy and recall, suggesting robustness.

        🔍 Key skills: logistic regression, binary classification, feature engineering, text processing, model validation, Scikit-learn, Pandas, Matplotlib, and deployment-ready preprocessing pipelines.
      `,
      tech: ["Python", "Scikit-learn", "Pandas"],
      image: profilePic,
      link: "https://github.com/igychen/spam-classifier"
    },
    {
      title: "OCR Automation Tool",
      description: "Extracted structured text from scanned documents using TrOCR and OpenCV preprocessing.",
      detail: "Automated the extraction of structured text from scanned documents using TrOCR and OpenCV for preprocessing. This tool streamlines document digitization and demonstrates my experience with computer vision and OCR.",
      tech: ["Python", "OpenCV", "Hugging Face"],
      image: profilePic,
      link: "https://github.com/igychen/ocr-automation"
    },
    {
      title: "Secure File Sharing",
      description: "Designed a stateless secure file sharing system in Golang using encryption and HMAC.",
      detail: "Developed a secure file sharing system in Go, utilizing encryption and HMAC for data integrity. The system is stateless and deployable on GCP, showing my skills in backend security and cloud deployment.",
      tech: ["Go", "Crypto", "GCP"],
      image: profilePic,
      link: "https://github.com/igychen/secure-file-sharing"
    }
  ];

  const [selected, setSelected] = useState(null);

  useEffect(() => {
    document.body.style.overflow = selected !== null ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [selected]);

  const modal = selected !== null && (
    <div className="fixed top-0 left-0 w-screen h-screen z-50 bg-white dark:bg-gray-900 text-gray-800 dark:text-white overflow-y-auto">
      <button
        className="absolute top-6 right-8 text-3xl text-gray-500 hover:text-black dark:hover:text-white z-50"
        onClick={() => setSelected(null)}
        aria-label="Close"
      >
        &times;
      </button>

      <div className="w-full max-w-5xl mx-auto px-6 py-20">
        <img
          src={projects[selected].image}
          alt={projects[selected].title}
          className="w-full h-64 object-cover object-top rounded-lg mb-6"
        />
        <h3 className="text-4xl font-bold mb-4">{projects[selected].title}</h3>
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
  );

  return (
    <>
      <FadeInSection>
        <section id="projects" className="py-20 px-4 max-w-6xl mx-auto text-center bg-white dark:bg-gray-900">
          <h2 className="text-3xl font-bold mb-10">Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p, i) => (
              <button
                key={i}
                onClick={() => setSelected(i)}
                className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white rounded-xl shadow-md p-6 transition-transform duration-300 hover:scale-105 hover:shadow-xl block text-left w-full focus:outline-none"
              >
                <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">{p.description}</p>
                <div className="flex flex-wrap justify-center gap-2 text-sm">
                  {p.tech.map((t, j) => (
                    <span
                      key={j}
                      className="px-4 py-2 bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-white rounded-full text-sm font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </button>
            ))}
          </div>
        </section>
      </FadeInSection>

      {/* 모달은 섹션 밖에 위치 */}
      {modal}
    </>
  );
}

export default Projects;