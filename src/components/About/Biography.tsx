import { profile } from "../../lib/content";

/**
 * Biography: a short paragraph built only from resume facts.
 * The user will supply their own words later.
 */
export function Biography() {
  return (
    <div>
      <h3 className="mb-4 text-sm tracking-[0.16em] text-muted">BIOGRAPHY</h3>

      <div className="space-y-3 text-sm leading-relaxed text-fg">
        <p>
          I like finding out how things work and then trying to make them better. For me it started with processors and with how one piece of hardware talks to another. It has pulled me through analog circuits, FPGAs, embedded boards and hardware security since. A research internship at the Semiconductor Research Centre is where the CMOS amplifier and the nanogenerator model came from.
        </p>
        <p>
         The project that taught me the most is the RISC-V secure-boot SoC. It was real work, and it took focus and consistency to finish. Picking one thing and sticking to it doesn't come naturally to me, and that project is where I learned how much finishing something takes.
        </p>
        <p className="text-[12px] text-muted">Based in {profile.location}.</p>
      </div>
    </div>
  );
}
