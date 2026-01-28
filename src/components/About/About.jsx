import "./About.css";
export default function AboutMe() {
  return (
    <section 
      id="about"
      className="min-h-[70vh] w-full grid sm:grid-cols-1 lg:grid-cols-2 text-center items-center mt-9"
    >
      {/* Text Content */}
      <div className="p-6 md:p-10  order-1 md:order-1 text-left">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-6">About Me</h1>
        <p className="text-base md:text-lg text-white leading-relaxed">
          I enjoy working on projects that challenge my skills and allow me to learn new technologies. 
          My goal is to build user-friendly applications that provide seamless experiences across different devices.
        </p>
      </div>

      {/* Image */}
      <div 
        className="h-[30vh] md:h-[60vh] w-full order-1 md:order-2 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url(./src/assets/2.png)" }}
      />
    </section>
  );
};