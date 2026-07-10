import Scramble from "./Scramble";
import TypeTitle from "./TypeTitle";

export default function SectionHeading({
  chip,
  title,
  id,
  aside,
}: {
  chip: string;
  title: string;
  id?: string;
  aside?: React.ReactNode;
}) {
  return (
    <div
      id={id}
      className="flex scroll-mt-24 flex-col gap-4 sm:flex-row sm:items-center sm:gap-0"
    >
      <span className="inline-flex h-12 w-fit min-w-[170px] items-center justify-center border border-irrex px-6 text-[16px] whitespace-pre text-irrex">
        <Scramble text={chip} />
      </span>
      <h2 className="text-[28px] font-bold text-fog sm:ml-[30px] sm:text-[48px]">
        <TypeTitle text={title} />
      </h2>
      {aside && <div className="sm:ml-auto">{aside}</div>}
    </div>
  );
}
