"use client";
import Marquee from "react-fast-marquee";


const icons = [
  { class: "devicon-react-original", label: "React" },
  { class: "devicon-github-original", label: "GitHub" },
  { class: "devicon-flutter-plain", label: "Flutter" },
  { class: "devicon-html5-plain", label: "HTML5" },
  { class: "devicon-css3-plain", label: "CSS3" },
  { class: "devicon-javascript-plain", label: "JavaScript" },
  { class: "devicon-tailwindcss-plain", label: "Tailwind" },
  { class: "devicon-python-plain", label: "Python" },
  { class: "devicon-slack-plain", label: "Slack" },
];

export default function Icons() {
  return (
    <section className="w-[130vw] -ml-[15vw] rotate-3 py-6 border-t border-white/10">
      <Marquee speed={50} gradient={false} pauseOnHover>
        {[...icons, ...icons, ...icons].map((icon, i) => (
          <div
            key={`${icon.label}-${i}`}
            className="flex flex-col items-center gap-2 mx-10 text-white/70 hover:text-white transition-colors duration-300"
          >
            <i className={`${icon.class} text-5xl`} />
            <span className="text-xs uppercase tracking-widest font-(family-name:--font-integral)">
              {icon.label}
            </span>
          </div>
        ))}
      </Marquee>
    </section>
  );
}
