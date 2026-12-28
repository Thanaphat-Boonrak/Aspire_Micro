import AcademicCapIcon from "@heroicons/react/16/solid/esm/AcademicCapIcon";

export default function Home() {
  return (
    <div className="flex h-[calc(100vh-160px)] items-center justify-center">
      <div className="flex flex-col items-center justify-center gap-5 text-5xl text-secondary">
        <AcademicCapIcon className="h-96 w-96" />
        <div>Welcome to learning space</div>
      </div>
    </div>
  );
}
