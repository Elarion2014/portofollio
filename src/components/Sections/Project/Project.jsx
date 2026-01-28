import Props from "../ProjectProps/Props"
export default function Project() {
  const projects = [
    { id: 1, category: "Web Development", title: "E-Commerce Platform", description: "Developed a full-stack e-commerce platform with React and Laravel, featuring secure payment integration, real-time inventory management, and a user-friendly shopping experience."},
    { id: 2, category: "Mobile App", title: "Fitness Tracker App", description: "Built a cross-platform mobile app using React Native, integrating wearable device APIs for real-time fitness tracking and personalized workout recommendations."                       },
    { id: 3, category: "Data Analysis", title: "Sales Dashboard", description: "Created an interactive dashboard with Python and Dash, visualizing sales data with real-time analytics and predictive trends for business decision-making."                             },
    { id: 4, category: "Game Development", title: "2D Puzzle Game", description: "Designed a 2D puzzle game using Unity and C#, featuring dynamic levels, smooth animations, and cross-platform support for desktop and mobile."                                        },
    { id: 5, category: "Backend Development", title: "RESTful API for Social Media", description: "Developed a scalable RESTful API with Node.js and Express, enabling secure user authentication, post management, and real-time notifications."                       },
    { id: 6, category: "Web Development", title: "Portfolio Website", description: "Crafted a responsive portfolio website using HTML, CSS, and JavaScript, showcasing projects with modern UI/UX design and SEO optimization."                                         },
    { id: 7, category: "Machine Learning", title: "Image Recognition System", description: "Built a convolutional neural network with TensorFlow for real-time image recognition, achieving 95% accuracy on a custom dataset."                                          },
    { id: 8, category: "Enterprise Solution", title: "Inventory Management System", description: "Developed a .NET-based inventory system with real-time tracking, automated reporting, and integration with third-party logistics APIs."                               },
    { id: 9, category: "Web Development", title: "Online Learning Platform", description: "Created a scalable learning management system with Laravel and Vue.js, supporting course creation, user progress tracking, and interactive quizzes."                         },
    { id: 10, category:"System Programming", title: "File Compression Utility", description: "Implemented a high-performance file compression tool in C++, optimizing for speed and minimal memory usage across large datasets."                                        },
    { id: 11, category:"Web Development", title: "Event Booking System", description: "Built a full-stack event booking platform with Spring Boot and React, featuring secure payment processing and dynamic event scheduling."                                         },
    { id: 12, category:"Automation", title: "CI/CD Pipeline Automation", description: "Designed a Jenkins-based CI/CD pipeline for automated testing and deployment of microservices, reducing deployment time by 40%."                                                 },
  ];

  return (
    <section id="project" className="py-[8] sm:text-center sm:items-center ml-[3rem]">
      <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-4 p-12rem max-w-7xl w-full sm:ml-14 items-center">
        {projects.map((items) => (
          <Props key={items.id}  id={items.id} category={items.category} title={items.title} description={items.description}></Props>
        ))}
      </div>
    </section>
  );
}

