export default function Home() {
  return (
    <main
      className="min-h-screen flex items-center px-6"
      style={{
        background: `
          radial-gradient(
            750px circle at 0% 0%,
            rgba(59, 130, 246, 0.7) 0%,
            rgba(0, 0, 0, 1) 70%
          )
        `,
        backgroundColor: "black",
      }}
    >
      <div className="max-w-3xl">
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-white leading-snug">
          Jetzt mit echter <br /> IT Sicherheit beginnen?
        </h1>

        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          {/* Yellow Filled Button */}
          <button className="bg-yellow-400 text-black font-bold px-6 py-3 rounded-md hover:bg-yellow-500 transition">
            Erstgespräch vereinbaren
          </button>

          {/* Yellow Outline Button */}
          <button className="border border-yellow-400 text-yellow-400 font-bold px-6 py-3 rounded-md hover:bg-yellow-400 hover:text-black transition">
            Kontakt aufnehmen
          </button>
        </div>
      </div>
    </main>
  );
}
