import { Flipcard } from "../components/Flipcard";
import { reasons } from "../lib/reasons";

export default function App() {
  return (
    <>
      {/* Interactive Cards Section */}
      <section className="snap-start min-h-screen w-full bg-slate-900 p-8 md:p-16 flex flex-col items-center">
        <h2 className="text-3xl font-serif mb-12">The little things...</h2>
        
        {/* The Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl">
          {reasons.map((reason) => (
            <Flipcard key={reason.id} data={reason} />
          ))}
        </div>
      </section>
    </>
  );
}