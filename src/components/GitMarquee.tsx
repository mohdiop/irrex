const COMMANDS = ["git init", "git add", "git commit", "git push"];

export default function GitMarquee() {
  return (
    <div className="overflow-hidden border-y border-deco">
      <div className="flex w-max animate-marquee">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex" aria-hidden={copy === 1}>
            {COMMANDS.map((cmd) => (
              <span
                key={cmd}
                className="flex h-[69px] w-[240px] items-center justify-center border-r border-deco text-[12px] font-bold lowercase text-deco lg:w-[320px]"
              >
                {cmd}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
