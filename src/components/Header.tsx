"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useUser, useClerk } from "@clerk/nextjs";
import { Lora, Plus_Jakarta_Sans } from "next/font/google";

const lora = Lora({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export default function Header() {
  const pathname = usePathname();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { isLoaded, isSignedIn, user } = useUser();
  const { signOut } = useClerk();

  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSignOut = async () => {
    await signOut();
    window.location.href = "/sign-in";
  };

  const toggleUserMenu = () => {
    setShowUserMenu((prev) => !prev);
  };

  const navLinkClass = (active: boolean) =>
    `rounded-xl px-4 py-2 text-[16px] sm:text-[17px] font-medium tracking-[-0.01em] transition-colors whitespace-nowrap ${
      active
        ? "bg-[#F3E7E5] text-[#98302d] font-semibold"
        : "text-[#57534E] hover:text-[#1C1917] hover:bg-[#1C1917]/[0.03]"
    }`;

  return (
    <header
      className={`${plusJakartaSans.className} sticky top-0 z-30 w-full bg-[#fbf7f0] border-b border-[#E7E5E4]`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        {/* Logo gốc + Tên */}
        <Link href="/" className="flex items-center gap-3.5 shrink-0 focus:outline-none">
          <Image
            src="/logo.png"
            alt="Versatile Logo"
            width={46}
            height={46}
            priority
            className="rounded-full object-contain"
          />
          <div className="leading-none">
            <span
              className={`${lora.className} block text-[21px] sm:text-[22px] font-bold tracking-tight text-[#1C1917]`}
            >
              1% Better
            </span>
            <span className="mt-1.5 block text-[11px] font-medium uppercase tracking-[0.22em] text-[#6B665F]">
              English Lab
            </span>
          </div>
        </Link>

        {/* Chỉ hiện thanh nav khi đã đăng nhập */}
        {isLoaded && isSignedIn && (
          <nav className="flex items-center gap-2 sm:gap-5 overflow-x-auto" aria-label="Main sections">
            <Link href="/" className={navLinkClass(pathname === "/")}>
              Home
            </Link>

            <Link
              href="/grammar"
              className={navLinkClass(pathname?.startsWith("/grammar") ?? false)}
            >
              Grammar
            </Link>

            <Link
              href="/vocabulary"
              className={navLinkClass(pathname?.startsWith("/vocabulary") ?? false)}
            >
              Vocabulary
            </Link>

            <Link
              href="/mindmap"
              className={navLinkClass(pathname?.startsWith("/mindmap") ?? false)}
            >
              Mindmap
            </Link>
          </nav>
        )}

        {/* Log in + Sign up pill (hoặc User Profile khi đã đăng nhập) */}
        {!isLoaded || !isSignedIn ? (
          <div className="flex items-center gap-5 shrink-0">
            <Link
              href="/sign-in"
              className="text-[16px] font-medium text-[#3F3B36] hover:text-[#98302d] transition-colors whitespace-nowrap"
            >
              Log in
            </Link>
            <Link
              href="/sign-in"
              className="rounded-full bg-[#98302d] px-7 py-3 text-[16px] font-semibold text-white hover:bg-[#7d2624] transition-colors whitespace-nowrap"
            >
              Sign up
            </Link>
          </div>
        ) : (
          <div ref={userMenuRef} className="relative flex items-center gap-2.5 shrink-0">
            <div className="hidden sm:flex items-center gap-1.5 mr-1">
              <div className="flex items-center gap-1 rounded-full border border-[#E7E5E4] bg-white px-2.5 py-1 text-xs font-semibold text-[#1C1917]">
                <Image src="/carrot.png" alt="Carrot icon" width={16} height={16} />
                <span>3</span>
              </div>
              <div className="flex items-center gap-1 rounded-full border border-[#E7E5E4] bg-white px-2.5 py-1 text-xs font-semibold text-[#1C1917]">
                <Image src="/treak.png" alt="Streak icon" width={16} height={16} />
                <span>3</span>
              </div>
            </div>

            <button
              type="button"
              onClick={toggleUserMenu}
              className="flex items-center gap-2 rounded-full border border-[#E7E5E4] bg-white pl-1.5 pr-4 py-1 text-sm font-medium text-[#1C1917] hover:border-[#98302d]/40 transition-colors"
            >
              <Image
                src={user.imageUrl}
                alt="User avatar"
                width={30}
                height={30}
                className="rounded-full object-cover"
              />
              <span className="max-w-[110px] truncate text-sm font-semibold">
                {user.firstName ? user.firstName.toUpperCase() : "PROFILE"}
              </span>
            </button>

            {showUserMenu && (
              <div className="absolute right-0 top-full mt-2 w-52 rounded-xl border border-[#E7E5E4] bg-[#fbf7f0] p-1.5 shadow-sm z-30">
                <Link
                  href="/my-profile"
                  onClick={() => setShowUserMenu(false)}
                  className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-[#1C1917] hover:bg-[#F3E7E5]/60"
                >
                  <Image src="/profile-icon.png" alt="Profile icon" width={20} height={20} />
                  My profile
                </Link>
                <Link
                  href="/my-dictionary"
                  onClick={() => setShowUserMenu(false)}
                  className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-[#1C1917] hover:bg-[#F3E7E5]/60"
                >
                  <Image src="/carrot-icon.png" alt="My Dictionary icon" width={20} height={20} />
                  My Dictionary
                </Link>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm font-medium text-[#98302d] hover:bg-[#F3E7E5]/60"
                >
                  <Image src="/logout-icon.png" alt="Logout icon" width={20} height={20} />
                  Log out
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}