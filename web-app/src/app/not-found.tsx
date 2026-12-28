import { Button } from "@heroui/react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="h-full flex items-center justify-center">
      <div className="text-center space-y-6">
        <h1 className="text-5xl font-bold">404 - Page Not Found</h1>
        <p className="text-lg text-red-500 ">Sorry, the page you are looking for doesn't exist.</p>
        <Link href="/">
          <Button className="text-default-foreground border-default-foreground" variant="outline">
            Go Home
          </Button>
        </Link>
      </div>
    </div>
  );
}
