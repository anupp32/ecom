// "use client";

// import { signOut } from "firebase/auth";
// import React from "react";
// import { auth } from "../../../lib/firestore/firebase";
// import { LogOut } from "lucide-react";

// const LogOutButton = () => {
//   return (
//     <button
//       className="h-9 w-9 flex justify-center items-center rounded-full hover:bg-[#ff6d4d] hover:text-white transition"
//       onClick={async () => {
//         try {
//           await toast.promise(signOut(auth), {
//             error: (e) => e?.message,
//             loading: "Loading...",
//             success: "Successfully Logged Out",
//           });
//         } catch (error) {
//           toast.error(error?.message);
//         }
//       }}
//     >
//       <LogOut size={15} />
//       Logout
//     </button>
//   );
// };

// export default LogOutButton;

"use client";

import { signOut } from "firebase/auth";
import React from "react";
import { auth } from "../../../lib/firestore/firebase";
import { LogOut } from "lucide-react";
import { toast } from "react-hot-toast";
import { useAuth } from "../../../contexts/AuthContext";

const LogOutButton = () => {
  const { user } = useAuth();
  if (!user) {
    return <></>;
  }
  return (
    <button
      className="px-3 h-9 flex justify-center items-center gap-2 rounded-full hover:bg-[#ff6d4d] hover:text-white transition"
      onClick={async () => {
        if (!confirm("Are you sure")) return;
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
      <LogOut size={18} />
    </button>
  );
};

export default LogOutButton;
