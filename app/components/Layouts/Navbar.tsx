export default function Navbar() {
  return (
    <nav className="absolute top-0 left-0 w-full z-50">
      <ul className="flex p-4 text-white justify-between mx-51.75 text-2xl font-(family-name:--font-integral)">
        <li><a href="#about" className="hover:text-fuchsia-400 transition-colors duration-200">ABOUT</a></li>
        <li><a href="#customers" className="hover:text-fuchsia-400 transition-colors duration-200">CUSTOMERS</a></li>
        <li><a href="#projects" className="hover:text-fuchsia-400 transition-colors duration-200">PROJECTS</a></li>
        <li><a href="#contact" className="hover:text-fuchsia-400 transition-colors duration-200">CONTACT</a></li>
      </ul>
    </nav>
  );
}
