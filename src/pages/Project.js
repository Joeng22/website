const projects = [
    { title: "Skyline Tower", image: "/assets/skyline.jpg" },
    { title: "Green Villa", image: "/assets/villa.png" },
    { title: "Metro Mall", image: "/assets/mall.jpg" },
  ];
  
  export default function Projects() {
    return (
      <div className="p-8 bg-gray-100">
        <h2 className="text-3xl font-bold text-center text-blue-900 mb-8">Our Projects</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((proj, idx) => (
            <div key={idx} className="bg-white shadow rounded overflow-hidden">
              <img src={proj.image} alt={proj.title} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-xl font-semibold">{proj.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  