"use client";
import React, { useState } from "react";
import Link from "next/link";
import {
  Heart,
  Search,
  ShoppingCart,
  UserCircle2,
  Menu,
  X,
} from "lucide-react";
import LogOutButton from "./LogOutButton";
import HeaderClientButtons from "./HeaderClientButtons";
import AdminButton from "./AdminButton";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleScrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    } else {
      // fallback: if not on homepage, navigate to home + hash
      window.location.href = "/#contact";
    }
    setMenuOpen(false);
  };

  const menuList = [
    { name: "Home", link: "/" },
    { name: "About", link: "/about" },
    { name: "Contact", onClick: handleScrollToContact },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white opacity-90 backdrop-blur-2xl py-3 px-4 md:px-10 flex items-center justify-between shadow-md">
      {/* Logo */}
      <Link href="/" className="flex items-center">
        <img
          src="/images/logo.png"
          alt="Logo"
          className="h-10 w-auto object-contain"
        />
      </Link>

      {/* Desktop Menu */}
      <div className="hidden md:flex gap-6 items-center font-medium">
        {menuList.map((menu, index) =>
          menu.onClick ? (
            <button
              key={index}
              onClick={menu.onClick}
              className="hover:text-[#ff6d4d] transition-colors text-[#053262]"
            >
              {menu.name}
            </button>
          ) : (
            <Link
              key={index}
              href={menu.link}
              className="hover:text-[#ff6d4d] transition-colors text-[#053262]"
            >
              {menu.name}
            </Link>
          )
        )}
      </div>

      {/* Icons */}
      <div className="flex gap-2 md:gap-3 items-center">
        <AdminButton />
        <IconButton href="/search" title="Search" icon={<Search size={18} />} />
        <HeaderClientButtons />
        <IconButton
          href="/account"
          title="Account"
          icon={<UserCircle2 size={18} />}
        />
        <LogOutButton />

        {/* Mobile menu button */}
        <button
          className="md:hidden h-9 w-9 flex justify-center items-center rounded-md hover:bg-gray-100"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-md border-t flex flex-col items-center py-4 md:hidden">
          {menuList.map((menu, index) =>
            menu.onClick ? (
              <button
                key={index}
                onClick={menu.onClick}
                className="w-full text-center py-2 hover:bg-gray-100 text-[#053262]"
              >
                {menu.name}
              </button>
            ) : (
              <Link
                key={index}
                href={menu.link}
                className="w-full text-center py-2 hover:bg-gray-100 text-[#053262]"
                onClick={() => setMenuOpen(false)}
              >
                {menu.name}
              </Link>
            )
          )}
        </div>
      )}
    </nav>
  );
};

const IconButton = ({ href, title, icon }) => (
  <Link href={href}>
    <button
      title={title}
      className="h-9 w-9 flex justify-center items-center rounded-full hover:bg-[#ff6d4d] hover:text-white transition"
    >
      {icon}
    </button>
  </Link>
);

export default Header;

// "use client";
// import React, { useState } from "react";
// import Link from "next/link";
// import {
//   Heart,
//   Search,
//   ShoppingCart,
//   UserCircle2,
//   Menu,
//   X,
// } from "lucide-react";
// import LogOutButton from "./LogOutButton";
// import AuthContextProvider from "../../../contexts/AuthContext";
// import HeaderClientButtons from "./HeaderClientButtons";
// import AdminButton from "./AdminButton";

// const Header = () => {
//   const [menuOpen, setMenuOpen] = useState(false);

//   const menuList = [
//     { name: "Home", link: "/" },
//     { name: "About", link: "/about" },
//     { name: "Contact", link: "/contact" },
//   ];

//   return (
//     <nav className="sticky top-0 z-50 bg-white opacity-90 backdrop-blur-2xl py-3 px-4 md:px-10 flex items-center justify-between shadow-md">
//       {/* Logo */}
//       <Link href="/" className="flex items-center">
//         <img
//           src="/images/logo.png"
//           alt="Logo"
//           className="h-10 w-auto object-contain"
//         />
//       </Link>

//       {/* Desktop Menu */}
//       <div className="hidden md:flex gap-6 items-center font-medium">
//         {menuList.map((menu, index) => (
//           <Link
//             key={index}
//             href={menu.link}
//             className="hover:text-[#ff6d4d] transition-colors text-[#053262]"
//           >
//             {menu.name}
//           </Link>
//         ))}
//       </div>

//       {/* Icons */}
//       <div className="flex gap-2 md:gap-3 items-center">
//         <AdminButton />
//         <IconButton href="/search" title="Search" icon={<Search size={18} />} />
//         <HeaderClientButtons />
//         <IconButton
//           href="/account"
//           title="Account"
//           icon={<UserCircle2 size={18} />}
//         />

//         <LogOutButton />

//         {/* Mobile menu button */}
//         <button
//           className="md:hidden h-9 w-9 flex justify-center items-center rounded-md hover:bg-gray-100"
//           onClick={() => setMenuOpen(!menuOpen)}
//         >
//           {menuOpen ? <X size={20} /> : <Menu size={20} />}
//         </button>
//       </div>

//       {/* Mobile Menu Dropdown */}
//       {menuOpen && (
//         <div className="absolute top-full left-0 w-full bg-white shadow-md border-t flex flex-col items-center py-4 md:hidden">
//           {menuList.map((menu, index) => (
//             <Link
//               key={index}
//               href={menu.link}
//               className="w-full text-center py-2 hover:bg-gray-100 text-[#053262]"
//               onClick={() => setMenuOpen(false)}
//             >
//               {menu.name}
//             </Link>
//           ))}
//         </div>
//       )}
//     </nav>
//   );
// };

// const IconButton = ({ href, title, icon }) => (
//   <Link href={href}>
//     <button
//       title={title}
//       className="h-9 w-9 flex justify-center items-center rounded-full hover:bg-[#ff6d4d] hover:text-white transition"
//     >
//       {icon}
//     </button>
//   </Link>
// );

// export default Header;
