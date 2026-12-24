import { useCallback, useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";

const BEFORE_SECONDS = 40;
const AFTER_SECONDS = 3;
// The race plays at 10x speed, so 40 seconds takes 4.
const PLAYBACK_SPEED = 10;

const otherResults = [
  {
    before: "10–30+ min",
    after: "seconds",
    label: "Fixing common Hadoop incidents, with 10 incident types now automated",
  },
  {
    before: "Days",
    after: "minutes",
    label: "Gathering information to onboard to Kafka, across 130+ clusters",
  },
];

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const Bar = ({ seconds, color }: { seconds: number; color: string }) => {
  const width = `${(seconds / BEFORE_SECONDS) * 100}%`;
  return (
    <div className="relative mr-20 h-10 sm:mr-28 sm:h-14">
      <div className={`h-full rounded-sm ${color}`} style={{ width }} />
      <span className="absolute top-1/2 -translate-y-1/2 pl-4" style={{ left: width }}>
        {Math.floor(seconds)}s
      </span>
    </div>
  );
};

const Results = () => {
  const [elapsed, setElapsed] = useState(() =>
    prefersReducedMotion() ? BEFORE_SECONDS : 0
  );
  const chartRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef(0);

  const play = useCallback(() => {
    cancelAnimationFrame(frameRef.current);
    const start = performance.now();
    const tick = (now: number) => {
      const seconds = Math.max(0, ((now - start) / 1000) * PLAYBACK_SPEED);
      setElapsed(Math.min(seconds, BEFORE_SECONDS));
      if (seconds < BEFORE_SECONDS) {
        frameRef.current = requestAnimationFrame(tick);
      }
    };
    frameRef.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    const chart = chartRef.current;
    if (!chart || prefersReducedMotion()) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          play();
        }
      },
      { threshold: 0.6 }
    );
    observer.observe(chart);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameRef.current);
    };
  }, [play]);

  return (
    <section aria-labelledby="results-title" className="bg-primary text-primary-foreground">
      <div className="wrap py-14 sm:py-20">
        <h2 id="results-title" className="text-2xl sm:text-3xl">
          What I've sped up at Visa
        </h2>

        <div className="mt-10 flex items-center justify-between gap-4 text-lg text-primary-foreground/80">
          <p>
            Validating a Kafka cluster
            <span className="sr-only">
              : from {BEFORE_SECONDS} seconds to {AFTER_SECONDS} seconds
            </span>
          </p>
          <button
            type="button"
            onClick={play}
            className="flex items-center gap-2 py-1 transition-colors hover:text-primary-foreground motion-reduce:hidden"
          >
            <RotateCcw size={16} aria-hidden="true" />
            Replay
          </button>
        </div>
        <div
          ref={chartRef}
          aria-hidden="true"
          className="mt-4 space-y-3 text-2xl font-semibold tabular-nums sm:text-4xl"
        >
          <Bar seconds={elapsed} color="bg-primary-foreground/25" />
          <Bar seconds={Math.min(elapsed, AFTER_SECONDS)} color="bg-accent" />
        </div>

        <dl className="mt-14 grid gap-10 sm:grid-cols-2 sm:gap-12">
          {otherResults.map((result) => (
            <div key={result.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-2 max-w-sm text-lg text-primary-foreground/80">
                {result.label}
              </dt>
              <dd className="text-2xl font-semibold tracking-tight sm:text-3xl">
                <span className="text-primary-foreground/65">{result.before} to </span>
                {result.after}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default Results;
