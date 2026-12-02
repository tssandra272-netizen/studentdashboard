export default function StatCard({
  title,
  value,
  note,
  icon: Icon,
  tone = "brown",
}) {

  const colors = {
    brown: "bg-[#f2e8df] text-[#795548]",
    rose: "bg-[#f7e8e5] text-[#ad655b]",
    green: "bg-[#e8efe7] text-[#5d8060]",
    sand: "bg-[#f3eee3] text-[#a17d45]",
  };

  return (

    <div className="card p-5 transition hover:-translate-y-1 hover:shadow-lg">

      <div className="flex items-start justify-between">

        <div>
          <p className="text-xs font-semibold text-[#8b817a]">
            {title}
          </p>

          <h2 className="mt-2 text-3xl font-extrabold">
            {value}
          </h2>
        </div>

        <div className={`grid h-11 w-11 place-items-center rounded-2xl ${colors[tone]}`}>
          <Icon size={21} />
        </div>

      </div>

      <p className="mt-3 text-[11px] text-[#9b9088]">
        {note}
      </p>

    </div>
  );
}