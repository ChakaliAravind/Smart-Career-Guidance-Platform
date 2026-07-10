import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="w-full flex items-center justify-between px-8 py-4 bg-white shadow-md sticky top-0 z-50">
      
      {/* Logo */}
      <div className="text-2xl font-bold text-purple-600">
        SmartCareer
      </div>

      {/* Links */}
      <ul className="flex items-center gap-6 text-gray-700 font-medium">
        <li><Link className="hover:text-purple-600" to="/">Home</Link></li>
        <li><a className="hover:text-purple-600" href="#features">Features</a></li>
        <li><a className="hover:text-purple-600" href="#about">About</a></li>
        <li><a className="hover:text-purple-600" href="#contact">Contact</a></li>
        <li><Link className="hover:text-purple-600" to="/login">
  Login
</Link></li>
        <li>
          <Link
  to="/register"
  className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition"
>
  Register
</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;