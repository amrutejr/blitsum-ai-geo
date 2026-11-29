import { useEffect, useMemo } from "react";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import { engines } from "./shared";
import { DuckDuckGoIcon, BraveIcon, BingIcon, GoogleIcon } from "./brand-icons";

const searchEngines = [
  ...engines,
  { name: "DuckDuckGo", Icon: DuckDuckGoIcon },
  { name: "Brave Search", Icon: BraveIcon },
  { name: "Bing", Icon: BingIcon },
  { name: "Google", Icon: GoogleIcon },
];

export function EngineCarousel() {
  const autoScroll = useMemo(
    () =>
      AutoScroll({
        speed: 0.6,
        startDelay: 0,
        playOnInit: false,
        stopOnInteraction: true,
        stopOnMouseEnter: false,
      }),
    [],
  );
  const [ref, carousel] = useEmblaCarousel({ loop: true, align: "start" }, [autoScroll]);
  useEffect(() => {
    if (!carousel) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      if (preference.matches) autoScroll.stop();
      else autoScroll.play();
    };
    update();
    preference.addEventListener("change", update);
    return () => {
      preference.removeEventListener("change", update);
      autoScroll.stop();
    };
  }, [carousel, autoScroll]);
  return (
    <section
      className="engine-strip container"
      aria-label="Search engines"
      aria-roledescription="carousel"
    >
      <p>Across the search engines your customers use</p>
      <div
        className="engine-carousel"
        onMouseEnter={() => autoScroll.stop()}
        onMouseLeave={() => {
          if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) autoScroll.play();
        }}
        onTouchEnd={() => {
          if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) autoScroll.play();
        }}
      >
        <div className="engine-carousel-viewport" ref={ref}>
          <div className="engine-carousel-track">
            {searchEngines.map(({ name, Icon }, index) => (
              <div
                className="engine-carousel-slide"
                key={name}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${searchEngines.length}: ${name}`}
              >
                <span>
                  <Icon size={26} />
                  {name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
