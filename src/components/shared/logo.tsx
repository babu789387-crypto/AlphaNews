export default function Logo({ className }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      <div className="bg-accent text-accent-foreground p-2 rounded-md">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 4l4-4" />
          <path d="M4 4l4 4" />
          <path d="M10 12l-6 8" />
          <path d="M20 4l-6 8" />
          <path d="M14 12h6" />
        </svg>
      </div>
      <span className="font-bold text-xl font-headline">Alfa News</span>
    </div>
  );
}
