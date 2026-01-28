import ServiceCard from "../ServicesProps/ServicesProps.jsx";
export default function Services ()  {
  const servicesData = [
    { id:1 , title: 'Web Development', description: 'Creating responsive and user-friendly websites tailored to your needs.'    },
    { id:2 , title: 'Mobile App Development', description: 'Developing cross-platform mobile applications for iOS and Android.' },
    { id:3 ,title: 'UI/UX Design', description: 'Crafting intuitive and engaging user interfaces and experiences.'              },
  ];

  return (
    <section id="services" className="py-8 sm:items-center ml-[4rem]">
      <div>
        <h1 className="text-4xl font-bold text-center items-center mb-8">Services</h1>
        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-6 max-w-7xl w-full mx-auto justify-center">
          {servicesData.map((itmes) => (
            <ServiceCard key={itmes.id} title={itmes.title} description={itmes.description} ></ServiceCard>
          ))}
        </div>
      </div>
    </section>
  );
};

