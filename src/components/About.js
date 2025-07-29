import FadeInSection from './FadeInSection';
import profilePic from '../assets/profile.jpg'; // 이미지 파일은 public 또는 src/assets에 저장

function About() {
  return (
    <FadeInSection>
        <section id="about" className="relative py-20 text-center text-black dark:text-white min-h-[800px] bg-white dark:bg-gray-900 flex items-center justify-center">
        <img
        src={profilePic}
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover object-[center_30%] opacity-30"
        />
            <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
                <h2 className="text-4xl font-bold mb-6">About Me</h2>
                <p className="text-xl leading-relaxed text-center">
                I'm a rising senior at UC Berkeley studying Computer Science and Statistics. 
                I'm passionate about building clean, performant, and thoughtful software that solves real-world problems. 
                My interests include machine learning, web development, and data science.
                </p>
            </div>
        </section>
    </FadeInSection>
  );
}

export default About;
