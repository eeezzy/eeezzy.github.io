import FadeInSection from './FadeInSection';

function Experience() {
  const experiences = [
    {
      company: "LG AI Research",
      position: "Computer Vision Data Engineer Intern",
      period: "May 2025 - Aug 2025",
      location: "",
      description: "Developed LG's first VLM, Exaone 4.0 VL.",
      skills: ["Python", "PyTorch", "TensorFlow", "Computer Vision", "Git", "Selenium", "OpenCV", "Transformers"],
      highlights: [
        "Executed Exaone VL model inference and evaluation using Python, analyzing predictions and accuracy across diverse benchmark datasets to validate visual question answering (VQA) performance",
        "Automated a scalable image pipeline using Python, Selenium, OpenCV , and Transformers, reducing manual work by 10+ hrs/week and accelerating dataset curation for Exaone VL",
        "Optimized CI/CD/CT training pipeline for computer vision by labeling, classifying, and enriching 5,000+ scanned documents"
      ]
    }
  ];

  return (
    <FadeInSection>
      <section id="experience" className="py-20 px-4 max-w-6xl mx-auto bg-white dark:bg-gray-900">
        <h2 className="text-3xl font-bold mb-10 text-center">Experience</h2>
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div key={index} className="bg-gray-50 dark:bg-gray-800 rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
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
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Technologies Used:</h4>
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