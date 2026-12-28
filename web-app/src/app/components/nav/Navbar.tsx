import { AcademicCapIcon } from "@heroicons/react/16/solid";
import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";
import SearchInput from "./SearchInput";
import LoginButton from "./LoginButton";
import RegisterButton from "./RegisterButton";
import { getCurrentUser } from "@/app/lib/actions/auth-action";
import UserMenu from "./UserMenu";

export const NavBar = async () => {
  const user = await getCurrentUser();
  return (
    <header className="p-2 w-full fixed top-0 z-50 border-b border-border bg-surface text-surface-foreground">
      <div className="flex justify-between items-center  px-10 mx-auto">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-3">
            <AcademicCapIcon className="size-10 text-surface-secondary-foreground" />
            <h3 className="text-xl font-semibold uppercase">Learning Space</h3>
          </Link>
          <nav className="flex items-center gap-4 text-sm text-muted">
            <Link href="/">About</Link>
            <Link href="/">Products</Link>
            <Link href="/">Contacts</Link>
          </nav>
        </div>
        <SearchInput />

        <div className="flex shrink-0 items-center justify-end gap-3">
          <ThemeToggle />
          {user ? (
            <UserMenu user={user} />
          ) : (
            <>
              <LoginButton />
              <RegisterButton />
            </>
          )}
        </div>
      </div>
    </header>
  );
};
