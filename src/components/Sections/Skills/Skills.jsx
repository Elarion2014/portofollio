function SkillCard({ skill, level, description }) {
  return (
    <div className="bg-white rounded-lg shadow-white shadow-lg p-6 lg:w-[25rem] items-center min-h-[13rem] md:w-[20rem]">
      <h2 className="text-2xl font-bold mb-4 text-black">{skill}</h2>
      <p className="text-gray-700 mb-4">
        Proficiency level: {level}%. {description}
      </p>
      <div className="w-full bg-gray-200 rounded-full h-2.5 mb-4">
        <div
          className="bg-black h-2.5 rounded-full"
          style={{ width: `${level}%` }}
        ></div>
      </div>
      <p className="text-sm text-gray-600 mt-1">{level}% Proficiency</p>
    </div>
  );
}

function SkillsSection() {
  const skills = [
    {name: "React", level: 100, description: "Expert in building dynamic, component-based user interfaces with React, leveraging hooks, state management (Redux, Context API), and optimizing performance for scalable web applications."},
    {name: "JavaScript", level: 100, description: "Mastery in modern JavaScript (ES6+), crafting complex client-side logic, asynchronous programming (Promises, async/await), and integrating APIs for seamless functionality."},
    {name: "CSS", level: 100, description: "Proficient in creating responsive, visually appealing designs using CSS3, Tailwind, Flexbox, Grid, and animations to enhance user experience across devices."},
    {name: "HTML", level: 100, description: "Skilled in structuring semantic, accessible HTML5 markup, ensuring cross-browser compatibility and SEO-optimized web pages."},
    {name: "PHP", level: 50, description: "Advanced expertise in server-side development with PHP, building secure, scalable backend systems and APIs for dynamic web applications."},
    {name: "Laravel", level: 50, description: "Specialized in Laravel for rapid development of robust web applications, utilizing Eloquent ORM, Blade templating, and middleware for secure, maintainable code."},
    {name: "Python", level: 100, description: "Proficient in Python for data analysis, machine learning (TensorFlow, Pandas), and web development (Django, Flask), delivering versatile, efficient solutions."},
  ];

  return (
    <div className="min-h-screen flex items-center justify-center p-4 mx-[4rem]" id="skills">
      <div className="max-w-7xl w-full mx-auto items-center">
        <h1 className="text-3xl font-bold text-center text-white mb-6">
          My Skills
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-3 gap-4 items-center">
          {skills.map((skill, index) => (
            <SkillCard key={index} skill={skill.name} level={skill.level} description={skill.description} />
          ))}
        </div>
      </div>
    </div>
  );
}
export default SkillsSection;