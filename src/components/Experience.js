
import { useState } from 'react';
import FadeInSection from './FadeInSection';

function Experience() {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const experiences = [
    {
      company: "Basis Set Ventures",
      position: "AI Research Fellowship",
      period: "October 2025 - Present",
      location: "San Francisco, CA",
      skills: ["AI Evaluation", "Experimentation", "LLMs", "Prompt Engineering", "Python"],
      highlights: [
        "Conducted hands-on evaluations of emerging AI tools, models, and frameworks through small-scale experiments to explore their performance, scalability, and real-world applicability",
        "Synthesized experimental findings into technical demos to identify promising directions for AI research and venture applications"
      ]
    },
    {
      company: "LG AI Research",
      position: "Computer Vision AI Engineer Intern",
      period: "May 2025 - Aug 2025",
      location: "",
      description: "Developed LG's first multimodal model, EXAONE 4.0 VL",
      skills: ["VLM", "Computer Vision", "Python", "OpenCV", "Docker", "GCP", "Hugging Face", "Transformers", "Selenium", "Flask"],
      highlights: [
        "Increased benchmark performance by ~5% for EXAONE 4.0 VL model by tuning inference parameters and prompt engineering",
        "Built a CI/CD/CT-enabled computer vision data pipeline using Selenium, OpenCV , and Transformers, automating image crawling and postprocessing to save 10+ hrs/week",
        "Developed a Flask-based web application for automated OCR result visualization and image comparison, reducing manual evaluation time by 40%"
      ]
    },
    {
      company: "FactGrid Cuneiform",
      position: "AI Research Assistant",
      period: "Feb 2025 - Aug 2025",
      location: "Berkeley, CA",
      description: "",
      skills: ["Python", "PyTorch", "Transformers", "OpenCV", "Pillow", "TrOCR", "OCR", "Google Colab"],
      highlights: [
        "Built a computer vision pipeline for detecting, dewarping, segmenting, and labeling 2,0000+ cuneiform tablet images, producing clean line-level data for OCR/HTR training",
        "Developed an OCR workflow using OpenCV preprocessing, TrOCR recognition, and LLM-based text correction, plus CV tools for converting scanned drawings into model-ready line art"
      ],
    },
    {
      company: "Berkeley URAP",
      position: "Data Science Research Assistant",
      period: "Aug 2024 - May 2025",
      location: "Berkeley, CA",
      description: "",
      skills: ["Python", "GUI", "Statsmodels", "Matplotlib", "Numpy", "Pandas", "Seaborn", "Scikit-learn"],
      highlights: [
        "Conducted statistical analysis of a 50,000+ earthquake dataset using Python (Pandas, NumPy), establishing quantitative relationships between moment magnitude (Mw) and local magnitude (Ml) scales",
        "Designed and evaluated predictive models with error diagnostics, improving the interpretability of seismic magnitude conversion and correlation across recording systems"
      ]
    }
  ];

  return (
    <>

      
      <FadeInSection>
        <section id="experience" className="pt-11 pb-16 px-3 max-w-6xl mx-auto bg-white dark:bg-gray-900">
        <h2 className="text-4xl font-bold mb-12 text-center">Experience</h2>
        <div className="space-y-6">
          {experiences.slice(0, isExpanded ? experiences.length : 2).map((exp, index) => (
            <div key={index} className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 shadow-lg transition-all duration-300 transform hover:scale-105">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-3">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1.5">
                    {exp.position}
                  </h3>
                  <p className="text-lg text-gray-800 dark:text-white font-semibold mb-1">
                    {exp.company}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    {exp.period} • {exp.location}
                  </p>
                </div>
                <div className="mt-3 md:mt-0 flex items-start gap-1.5">
                  {exp.company === "LG AI Research" && (
                    <a
                      href="https://www.youtube.com/watch?v=EGzIMo4AizA&t=1323s"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-3 py-2 rounded-lg transition-colors duration-200 text-xs font-medium bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
                    >
                      LG AI Talk Concert Video
                    </a>
                  )}
                  {exp.github && (
                    <a
                      href={exp.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-3 py-2 rounded-lg transition-colors duration-200 text-xs font-medium bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
                    >
                      GitHub
                    </a>
                  )}
                </div>
              </div>
              
              <p className="text-sm text-gray-700 dark:text-gray-300 mb-5 leading-relaxed">
                {exp.description}
              </p>
              
              <div className="mb-5">
                <h4 className="text-base font-semibold text-gray-900 dark:text-white mb-2">Key Achievements:</h4>
                <ul className="space-y-1.5">
                  {exp.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-gray-600 dark:text-gray-400 mr-1.5">•</span>
                      <span className="text-sm text-gray-700 dark:text-gray-300">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-base font-semibold text-gray-900 dark:text-white mb-2">Skills Used:</h4>
                <div className="flex flex-wrap gap-1.5">
                  {exp.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-0.5 bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-white rounded-full text-xs font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        {experiences.length > 3 && (
          <div className="flex justify-center mt-8">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="inline-flex items-center text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-gray-100 transition-colors duration-200 cursor-pointer"
            >
              {isExpanded ? 'View Less' : 'View More'}
              <svg
                className={`ml-2 w-4 h-4 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        )}
      </section>
    </FadeInSection>
    </>
  );
}

export default Experience; 