import Image from  "../../../assets/6.png";
export default function Props(props) {
  return (
     <div key={props.id} className="mt-6">
       <div className="border border-white bg-white min-h-[12rem] lg:w-[25rem] rounded-[10px] overflow-hidden  mx-auto sm:w-[20rem]">
         <img src={Image} alt={props.title}className="w-full hover:opacity-90"/>
         <div className="p-4">
           <span className="text-sm text-[#000013]">{props.category}</span>
           <div className="flex justify-between capitalize mt-2.5">
             <h3 className="font-roboto font-black italic text-black">{props.title}</h3>
             <a href="#"className="text-blue-600 no-underline hover:text-[#601cfc]">More Details</a>
           </div>
           <p className="text-gray-700 text-sm mt-2">{props.description}</p>
         </div>
       </div>
     </div>
  )
}
