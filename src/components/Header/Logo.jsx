const Logo = () => (
  <div className="flex items-center">
    <div className="w-12 h-12 flex items-center justify-center bg-white rounded-full mr-2">
      <img 
        className="w-10 h-10 rounded-full" 
        src="img/logo.jpg" 
        alt="University Logo" 
      />
    </div>
    <div>
      <h1 className="text-white font-poppins font-bold text-xl">
        Ethiopian Defense University
      </h1>
      <p className="text-gray-400 text-xs">Excellence in Defense Education</p>
    </div>
  </div>
);

export default Logo;