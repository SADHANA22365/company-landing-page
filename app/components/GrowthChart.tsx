"use client";

export default function GrowthChart() {
  const growthData = [
    { year: "2018", value: 10 },
    { year: "2019", value: 25 },
    { year: "2020", value: 40 },
    { year: "2021", value: 60 },
    { year: "2022", value: 85 },
    { year: "2023", value: 110 },
    { year: "2024", value: 140 },
    { year: "2025", value: 170 },
    { year: "2026", value: 200 },
  ];

  return (
    <section className="space-y-10">
      <h2 className="text-3xl font-bold text-center">
        Company Growth Over the Years
      </h2>

      <div className="flex items-end justify-between gap-3 h-64 px-4">
        {growthData.map((item) => (
          <div
            key={item.year}
            className="flex flex-col items-center flex-1"
          >
            {/* Bar */}
            <div
              className="w-full max-w-[40px] bg-blue-200 rounded-t-xl 
                         hover:bg-blue-300 transition-all"
              style={{ height: `${item.value}px` }}
              title={`${item.value}+ projects`}
            />

            {/* Year */}
            <span className="mt-3 text-sm text-gray-600">
              {item.year}
            </span>
          </div>
        ))}
      </div>

      <p className="text-center text-sm text-gray-500">
        Growth measured by number of projects delivered each year
      </p>
    </section>
  );
}

