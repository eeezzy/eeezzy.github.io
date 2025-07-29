import FadeInSection from './FadeInSection';

function Skills() {
  const skills = ["Python", "Java", "JavaScript", "SQL", "React", "Tailwind", "TensorFlow", "Git", "GCP"];

  return (
    <FadeInSection>
      <section id="skills" className="py-20 px-4 max-w-5xl mx-auto text-center bg-white dark:bg-gray-900">
        <h2 className="text-3xl font-bold mb-8">Skills</h2>
        <div className="flex flex-wrap justify-center gap-4">
          {skills.map((skill) => (
            <span
              key={skill}
              className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white rounded-full text-sm font-medium"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>
    </FadeInSection>
  );
}

export default Skills;