import React from "react";

const Navbar = () => {
  const nav = [
    { id: 1, name: "About" },
    { id: 2, name: "Projects" },
    { id: 3, name: "Contact" },
  ];

  return (
    <nav className="container flex justify-between items-center mx-auto p-4 text-white">
      <div>
        <img src="/5.gif" alt="Logo" className="w-20 rounded-full" />
      </div>

      <ul className="flex space-x-6">
        {nav.map((item) => (
          <li
            key={item.id}
            className="hover:text-gray-300 transition duration-200 cursor-pointer capitalize"
          >
            {item.name}
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
