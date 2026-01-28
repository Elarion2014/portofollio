export default function LoadingSpinner() {
      return (
        <div className="flex items-center justify-center min-h-screen ">
          <div className="relative w-16 h-16">
            <div className="absolute border-4 border-t-blue-500 border-black rounded-full w-full h-full animate-spin"></div>
            <div className="absolute border-4 border-t-transparent border-blue-500 rounded-full w-12 h-12 top-2 left-2 animate-spin animate-reverse"></div>
          </div>
           <p className="text-white text-2xl ">Please make zoom screen 90%😊😊😊</p>
        </div>
      );
}     