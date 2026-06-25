import { Reveal } from "./Reveal";

export function Collage() {
  return (
    <section className="w-full max-w-4xl mx-auto px-4 py-16">
      <Reveal className="mb-10 text-center">
        <h2 className="font-serif text-4xl italic text-neutral-800">A Special Memory</h2>
        <p className="mt-2 text-xs tracking-widest text-neutral-500 uppercase">
          our favorite moments on film
        </p>
      </Reveal>

      <div className="w-full max-w-3xl mx-auto">
        <Reveal>
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-neutral-900 shadow-[0_20px_50px_rgba(0,0,0,0.25)] border border-neutral-800">
            <iframe
              src="https://www.youtube.com/embed/gJLVTKhTnog"
              title="Memory Video Player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-none"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Collage;