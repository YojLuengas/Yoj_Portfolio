export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-gray-950/80 backdrop-blur border-b border-gray-800 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

      


        <div className="flex gap-6 text-sm">

          <a href="#home" className="hover:text-blue-400" onClick={(e) => { e.preventDefault(); document.getElementById('home').scrollIntoView({behavior: 'smooth', block: 'start'}); }}>Home</a>
          <a href="#about" className="hover:text-blue-400" onClick={(e) => { e.preventDefault(); document.getElementById('about').scrollIntoView({behavior: 'smooth', block: 'start'}); }}>About</a>
          <a href="#projects" className="hover:text-blue-400" onClick={(e) => { e.preventDefault(); document.getElementById('projects').scrollIntoView({behavior: 'smooth', block: 'start'}); }}>Projects</a>
          <a href="#certs" className="hover:text-blue-400" onClick={(e) => { e.preventDefault(); document.getElementById('certs').scrollIntoView({behavior: 'smooth', block: 'start'}); }}>Certs</a>
          <a href="#contact" className="hover:text-blue-400" onClick={(e) => { e.preventDefault(); document.getElementById('contact').scrollIntoView({behavior: 'smooth', block: 'start'}); }}>Contact</a>
        </div>


      </div>
    </nav>
  );
}