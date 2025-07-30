import FadeInSection from './FadeInSection';

function Skills() {
  const languagesAndTools = [
    "Python", "Java", "C", "R", "Go", "SQL", "HTML/CSS", "Git", 
    "Jupyter Notebook", "Google Cloud Platform (GCP)", "Docker", "API"
  ];

  const libraries = [
    "PyTorch", "TensorFlow", "Scikit-learn", "Transformers (Hugging Face)", 
    "OpenCV", "Statsmodels", "NumPy", "Pandas", "Matplotlib"
  ];

  return (
    <FadeInSection>
      <section id="skills" className="py-20 px-4 max-w-7xl mx-auto text-center bg-white dark:bg-gray-900">
        <h2 className="text-4xl font-bold mb-12">Skills</h2>
        
        {/* Languages/Tools Section */}
        <div className="mb-12">
          <h3 className="text-xl font-semibold mb-6 text-gray-800 dark:text-gray-200">
            Languages/Tools
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {languagesAndTools.map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white rounded-full text-sm font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Libraries Section */}
        <div>
          <h3 className="text-xl font-semibold mb-6 text-gray-800 dark:text-gray-200">
            Libraries
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {libraries.map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white rounded-full text-sm font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>
    </FadeInSection>
  );
}

export default Skills;