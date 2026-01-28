export default function ServiceCard  (props){
    return(
            <div className="bg-white rounded-lg shadow-lg p-6 lg:w-[25rem] md:w-[20rem] mx-auto">
                <h2 className="text-2xl font-bold mb-4 text-black">{props.title}</h2>
                <p className="text-gray-700 mb-4">{props.description}</p>
                <a href="#" className="text-blue-500 hover:underline">Learn More</a>
            </div>
);
} 