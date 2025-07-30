import { useState, useEffect } from 'react';
import FadeInSection from './FadeInSection';
import digitImg from '../assets/proj_digit.png'; 

function Projects() {
  const projects = [
    {
      title: "Digit/Language Classification Model",
      description: "Built neural networks (MLP, RNN, CNN) for digit and language classification, achieving up to 98% accuracy.",
      detail: `
        Developed classification models for both image and text data using PyTorch and Scikit-learn.

        Trained a CNN on the MNIST dataset for digit recognition, achieving high accuracy through convolutional and pooling layers.
        Built an RNN for language identification, processing variable-length words to classify among five languages.
        Also implemented a logistic regression model for spam detection using custom text features and evaluated using ROC and AUC metrics.

        Applied preprocessing, hyperparameter tuning, and model validation techniques across all tasks.

        🔍 Key skills: CNN, RNN, Logistic Regression, Text & Image Classification, Model Evaluation
      `,
      tech: ["Python", "PyTorch", "Scikit-learn"],
      image: digitImg,
      link: "https://github.com/igychen/spam-classifier",
      date: "11/2024 - 12/2024"
    },
    {
      title: "OCR Automation Tool",
      description: "Built a logistic regression spam/ham classifier using feature engineering and ROC curves.",
      detail: "Automated the extraction of structured text from scanned documents using TrOCR and OpenCV for preprocessing. This tool streamlines document digitization and demonstrates my experience with computer vision and OCR.",
      tech: ["Python", "OpenCV", "Hugging Face"],
      image: digitImg,
      link: "https://github.com/igychen/ocr-automation",
      date: "2024"
    },
    {
      title: "Secure File Sharing",
      description: "Designed a stateless secure file sharing system in Golang using encryption and HMAC.",
      detail: "Developed a secure file sharing system in Go, utilizing encryption and HMAC for data integrity. The system is stateless and deployable on GCP, showing my skills in backend security and cloud deployment.",
      tech: ["Go", "Crypto", "GCP"],
      image: digitImg,
      link: "https://github.com/igychen/secure-file-sharing",
      date: "2024"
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
          <h2 className="text-5xl font-bold mb-10">Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p, i) => (
              <button
                key={i}
                onClick={() => setSelected(i)}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-md transition-transform duration-300 block w-full focus:outline-none group overflow-hidden"
              >
                <div className="relative w-full aspect-[4/3] overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover object-center rounded-t-xl"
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
        </section>
      </FadeInSection>

      {/* 모달은 섹션 밖에 위치 */}
      {modal}
    </>
  );
}

export default Projects;