// import { Lexend } from "next/font/google";
// import "./globals.css";
// import { HeroUIProvider } from "@heroui/react";
// import { Toaster } from "react-hot-toast";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";

// const lexend = Lexend({
//   subsets: ["latin"],
//   weight: ["400", "500", "600", "700"],
//   display: "swap",
// });

// export default function RootLayout({ children }) {
//   return (
//     <html lang="en">
//       <body className={`${lexend.className} antialiased`}>
//         <Toaster />
//         <HeroUIProvider locale="en">{children}</HeroUIProvider>
//       </body>
//     </html>
//   );
// }

import { Lexend } from "next/font/google";
import "./globals.css";
import { HeroUIProvider } from "@heroui/react";
import { Toaster } from "react-hot-toast";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import AuthContextProvider from "../../contexts/AuthContext";

const lexend = Lexend({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${lexend.className} antialiased`}>
        <Toaster />
        <HeroUIProvider locale="en">
          <AuthContextProvider>
            {children}
          </AuthContextProvider>
        </HeroUIProvider>
      </body>
    </html>
  );
}
