import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import { NavBar } from "./components/nav/Navbar";
import { SideMenu } from "./components/SideMenu";
import { Providers } from "./components/providers";

export const metadata: Metadata = {
  title: "Learning Space",
  description: "Ask questions, share answers, and explore topics.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full" suppressHydrationWarning>
      <body className="flex h-full flex-col bg-default text-foreground">
        <Providers>
          <NavBar />
          <div className="flex grow overflow-auto">
            <aside className="sticky top-0 basis-1/6 shrink-0 border-r border-default-foreground  px-6 pt-20">
              <SideMenu />
            </aside>
            <main className="h-full w-[60%] pt-20">{children}</main>
            <aside className="sticky w-full top-0 basis-1/6 shrink-0 px-6 border-l border-default-foreground pt-20">
              Right Content
            </aside>
          </div>
        </Providers>
      </body>
    </html>
  );
}
