import FadeInSection from './FadeInSection';

function Experience() {
  const experiences = [
    {
      company: "LG AI Research",
      position: "Computer Vision Data Engineer Intern",
      period: "May 2025 - Aug 2025",
      location: "",
      description: "Developed LG's first multimodal model, EXAONE 4.0 VL",
      skills: ["Vision-Language Models", "Computer Vision", "Python", "OpenCV", "Docker", "GCP", "Pillow", "Transformers", "Selenium", "Flask"],
      highlights: [
        "Improved multiple benchmark performance by ~5% for the Exaone VL model by tuning inference parameters (e.g., max tokens) and experimenting with prompt formats.",
        "Automated an image crawling/postprocessing pipeline using Python, Selenium, OpenCV, and Transformers, reducing manual work by 10+ hrs/week and accelerating dataset curation for Exaone VL",
        "Reduced manual image comparison work by 40% by developing a web-based evaluation tool using Flask, HTML, Pillow, and ImageHash",
        "Optimized CI/CD/CT training pipeline for computer vision by labeling, classifying, and enriching 5,000+ scanned documents"
      ]
    },
    {
      company: "FactGrid Cuneiform",
      position: "Engineering Research Assistant",
      period: "Feb 2025 - Aug 2025",
      location: "Berkeley, CA",
      description: "",
      skills: ["Python", "PyTorch", "Transformers", "OpenCV", "Pillow", "TrOCR", "Hugging Face", "OCR", "Image Preprocessing", "Google Colab"],
      highlights: [
        "Built a Python-based image preprocessing system to dewarp and segment 2,000+ high-resolution cuneiform tablet images, enabling accurate OCR training aligned with archaeological transliteration standards",
        "Developed a comprehensive archaeological digitization toolkit, automating handwritten text recognition (HTR) with TrOCR and PIL, and streamlining pottery drawing rasterization to generate high-resolution, model-ready training data"
      ],
      github: "https://gitfront.io/r/eeeezzzz/m85CU8XmchtH/Portfolio/tree/FactGrid_Cuneiform/"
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
    <FadeInSection>
      <section id="experience" className="pt-14 pb-20 px-4 max-w-6xl mx-auto bg-white dark:bg-gray-900">
        <h2 className="text-5xl font-bold mb-16 text-center">Experience</h2>
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div key={index} className="bg-gray-50 dark:bg-gray-800 rounded-xl p-8 shadow-lg transition-all duration-300 transform hover:scale-105">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {exp.position}
                  </h3>
                  <p className="text-xl text-gray-800 dark:text-white font-semibold mb-1">
                    {exp.company}
                  </p>
                  <p className="text-gray-600 dark:text-gray-300">
                    {exp.period} • {exp.location}
                  </p>
                </div>
                <div className="mt-4 md:mt-0 flex items-start gap-2">
                  {exp.company === "LG AI Research" && (
                    <button
                      className="inline-flex items-center px-4 py-3 rounded-lg transition-colors duration-200 text-sm font-medium"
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
                      onClick={() => {
                        // TODO: Add actual technical report link
                        console.log('Technical Report clicked');
                      }}
                    >
                      Technical Report
                    </button>
                  )}
                  {exp.github && (
                    <a
                      href={exp.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-4 py-3 rounded-lg transition-colors duration-200 text-sm font-medium"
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
                      GitHub
                    </a>
                  )}
                </div>
              </div>
              
              <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                {exp.description}
              </p>
              
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Key Achievements:</h4>
                <ul className="space-y-2">
                  {exp.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-gray-600 dark:text-gray-400 mr-2 mt-1">•</span>
                      <span className="text-gray-700 dark:text-gray-300">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Skills Used:</h4>
                <div className="flex flex-wrap gap-2">
                  {exp.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-white rounded-full text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </FadeInSection>
  );
}

export default Experience; 