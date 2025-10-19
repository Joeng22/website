export default function Home() {
  const projects = [
    { title: "Skyline Tower", image: "/assets/skyline.jpg" },
    { title: "Green Villa", image: "/assets/villa.jpg" },
    { title: "Metro Mall", image: "/assets/mall.jpg" },
  ];

  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Hero Section */}
      <section className="bg-[url('assets\\hero.png')] bg-cover bg-center text-white h-[80vh] flex items-center justify-center">
        <div className="bg-black/60 p-8 rounded text-center">
          <h1 className="text-5xl font-bold mb-4">BuildRight Constructions</h1>
          <p className="text-xl">Crafting spaces that inspire confidence and last generations.</p>
          <a href="/contact" className="mt-6 inline-block bg-yellow-500 text-black px-6 py-2 rounded hover:bg-yellow-400">Get a Quote</a>
        </div>
      </section>

      {/* Services */}
      <section className="p-8">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: "Residential", icon: "🏠" },
            { title: "Commercial", icon: "🏢" },
            { title: "Renovation", icon: "🛠️" },
          ].map((s, i) => (
            <div key={i} className="bg-white shadow-lg p-6 rounded text-center hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-2">{s.icon}</div>
              <h3 className="text-xl font-semibold">{s.title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="p-8">
        <h2 className="text-3xl font-bold text-blue-900 mb-6 text-center">Our Projects</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((proj, idx) => (
            <div key={idx} className="group relative overflow-hidden rounded shadow-lg">
              <img src={proj.image} alt={proj.title} className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300" />
              <div className="absolute bottom-0 bg-black/60 text-white w-full p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <h3 className="text-lg font-bold">{proj.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
