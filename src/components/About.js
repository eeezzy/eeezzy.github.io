import FadeInSection from './FadeInSection';
import profilePic from '../assets/profile.jpg'; // 이미지 파일은 public 또는 src/assets에 저장

function About() {
  const showPicture = new URLSearchParams(window.location.search).get('noPicture') !== '1';

  return (
    <FadeInSection>
        <section id="about" className="relative py-16 text-center text-black dark:text-white min-h-[800px] bg-white dark:bg-gray-900 flex items-center justify-center group">
        {showPicture && (
          <img
            src={profilePic}
            alt="Background"
            className="absolute inset-0 w-full h-full object-cover object-[center_30%] opacity-30 group-hover:opacity-10 transition-opacity duration-300"
          />
        )}
        <div className="relative z-10 max-w-5xl mx-auto px-3 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-3 md:mb-5">About Me!</h2>
          <h3 className="text-lg md:text-2xl font-bold mb-2">
            Hello! I'm I Gy Chen. (Pronounced as Easy!)
          </h3>
          <p className="text-base md:text-xl font-semibold mb-3 md:mb-5" style={{ color: '#1B3C53' }}>
            <span className="dark:text-white">AI/ML engineer building multimodal and agentic AI systems 🤖</span>
          </p>
          <p className="text-sm md:text-lg leading-relaxed text-center">
            I graduated from UC Berkeley with BA in CS and Stats, and now I am continuing my study at UPenn in MSE DSAI. <br />
            Each day, I am amazed how much AI helps bring ideas to life.<br />
            Lately, I've been diving deeper into Vision-Language Models (VLM) and Action (VLA).<br />
            <br />
            I've always loved creating things. First it was miniatures 🧸, then food 🍳, and now, it's software 💻. <br />
            I love music 🎶, especially musicals and classical. I LOVE learning instruments.
          </p>
        </div>
        </section>
    </FadeInSection>
  );
}

export default About;
