import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-950 flex flex-col items-center justify-center p-8 gap-8">
      <div className="text-center space-y-4 max-w-lg">
        <h1 className="text-4xl font-bold text-white tracking-tight">
          3DMe
        </h1>
        <p className="text-neutral-400 text-lg leading-relaxed">
          A production-ready 3D animated character embedding system built with
          Next.js and Spline. Drop a reusable character component into any page.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <Link
          href="/demo"
          className="px-6 py-3 bg-white text-neutral-950 rounded-lg font-medium text-sm hover:bg-neutral-200 transition-colors"
        >
          View Demo
        </Link>
      </div>

      <div className="mt-8 max-w-md text-sm text-neutral-500 space-y-3">
        <h2 className="text-neutral-300 font-medium text-base">Quick Start</h2>
        <ol className="list-decimal list-inside space-y-2">
          <li>Export your scene from <span className="text-neutral-300">spline.design</span> as a .splinecode URL</li>
          <li>Pass the URL to <code className="text-neutral-300 bg-neutral-800 px-1.5 py-0.5 rounded text-xs">&lt;SplineCharacter&gt;</code></li>
          <li>Use <code className="text-neutral-300 bg-neutral-800 px-1.5 py-0.5 rounded text-xs">useSplineCharacter()</code> to trigger animations</li>
        </ol>
      </div>
    </div>
  );
}
