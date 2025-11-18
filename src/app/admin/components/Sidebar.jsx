import React from "react";
import {
  LayoutDashboard,
  PackageOpen,
  ChartColumnStacked,
  ShoppingCart,
  Slack,
  CircleUserRound,
  Star,
  Images,
  LogOut,
  ShieldCheck,
} from "lucide-react";
import { usePathname } from "next/navigation";
import toast from "react-hot-toast";
import { signOut } from "firebase/auth";
import { auth } from "../../../../lib/firestore/firebase";
import Link from "next/link";

const Sidebar = () => {
  const menuList = [
    {
      name: "Dashboard",
      link: "/admin",
      icon: <LayoutDashboard className="h-5 w-5" />,
    },
    {
      name: "Orders",
      link: "/admin/orders",
      icon: <ShoppingCart className="h-5 w-5" />,
    },
    {
      name: "Products",
      link: "/admin/products",
      icon: <PackageOpen className="h-5 w-5" />,
    },
    {
      name: "Categories",
      link: "/admin/categories",
      icon: <ChartColumnStacked className="h-5 w-5" />,
    },
    {
      name: "Brands",
      link: "/admin/brands",
      icon: <Slack className="h-5 w-5" />,
    },

    {
      name: "Customers",
      link: "/admin/customers",
      icon: <CircleUserRound className="h-5 w-5" />,
    },
    {
      name: "Reviews",
      link: "/admin/reviews",
      icon: <Star className="h-5 w-5" />,
    },
    {
      name: "Collections",
      link: "/admin/collections",
      icon: <Images className="h-5 w-5" />,
    },
    {
      name: "Admins",
      link: "/admin/admins",
      icon: <ShieldCheck className="h-5 w-5" />,
    },
  ];

  return (
    <section className="sticky top-0 flex flex-col gap-8 justify-between bg-white border-r border-gray-400 px-5 py-4 h-screen overflow-hidden w-[250px] ">
      <div className="flex justify-center pt-2">
        {" "}
        <Link href={`/`}>
          <img
            className="h-14 object-contain"
            src="/images/logo.png"
            alt="Logo"
          />
        </Link>
      </div>

      <ul className="flex-1 h-full overflow-y-auto flex flex-col gap-4">
        {menuList.map((item) => (
          <Tab item={item} key={item.link} />
        ))}
      </ul>
      <div className="flex justify-center font-medium">
        <button
          className="flex gap-2 py-2 w-full justify-center hover:bg-red-500 hover:text-white rounded-xl ease-soft-spring duration-500 transition-all"
          onClick={async () => {
            try {
              await toast.promise(signOut(auth), {
                error: (e) => e?.message,
                loading: "Loading...",
                success: "Successfully Logged Out",
              });
            } catch (error) {
              toast.error(error?.message);
            }
          }}
        >
          <LogOut />
          Logout
        </button>
      </div>
    </section>
  );
};

export default Sidebar;

function Tab({ item }) {
  const pathname = usePathname();
  const isSelected = pathname === item.link;

  return (
    <li>
      <Link
        href={item.link}
        className={`flex items-center gap-3 px-4 py-2 rounded-xl font-medium ease-soft-spring transition-all duration-300 ${
          isSelected
            ? "bg-blue-600 text-white"
            : "bg-white text-black hover:text-[#000291]"
        }`}
      >
        {item.icon}
        {item.name}
      </Link>
    </li>
  );
}
