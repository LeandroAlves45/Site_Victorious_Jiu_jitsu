// Horarios.tsx

export function Horarios() {
  const schedule = [
    {
      time: "07h–08h",
      mon: "BJJ GI",
      tue: "",
      wed: "BJJ GI",
      thu: "",
      fri: "BJJ GI",
      sat: "Fechado",
      sun: "Fechado",
    },
    {
      time: "16h–17h",
      mon: "",
      tue: "BJJ Infantil",
      wed: "",
      thu: "BJJ Infantil",
      fri: "BJJ Infantil",
      sat: "Fechado",
      sun: "Fechado",
    },
    {
      time: "18h–19h",
      mon: "BJJ GI",
      tue: "BJJ NO-GI",
      wed: "BJJ GI",
      thu: "BJJ NO-GI",
      fri: "BJJ GI",
      sat: "Fechado",
      sun: "Fechado",
    },
    {
      time: "19h–20h",
      mon: "BJJ NO-GI",
      tue: "BJJ GI",
      wed: "BJJ NO-GI",
      thu: "BJJ GI",
      fri: "BJJ NO-GI",
      sat: "Fechado",
      sun: "Fechado",
    },
    {
      time: "20h–21h",
      mon: "BJJ GI",
      tue: "BJJ NO-GI",
      wed: "BJJ GI",
      thu: "BJJ NO-GI",
      fri: "BJJ GI",
      sat: "Fechado",
      sun: "Fechado",
    },
    {
      time: "21h–22h",
      mon: "BJJ NO-GI",
      tue: "BJJ GI",
      wed: "BJJ NO-GI",
      thu: "BJJ GI",
      fri: "BJJ NO-GI",
      sat: "Fechado",
      sun: "Fechado",
    },
  ];

  const days = [
    "Segunda",
    "Terça",
    "Quarta",
    "Quinta",
    "Sexta",
    "Sábado",
    "Domingo",
  ];
  type DayKey = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";
  const dayKeys: DayKey[] = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];

  return (
    <section id="horarios" className="py-24 bg-[#0A0A0A]">
      <div className="max-w-360 mx-auto px-20">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="text-white text-xs font-semibold tracking-[3px] uppercase px-4 py-2 rounded-full border border-[#333333]">
              Planeia o Teu Treino
            </span>
          </div>
          <h2 className="font-['Bebas_Neue'] text-white uppercase">Horários</h2>
        </div>

        {/* Schedule Table */}
        <div className="overflow-x-auto">
          <div className="min-w-200 bg-[#111111] rounded-xl overflow-hidden border border-[#1E1E1E]">
            {/* Table Header */}
            <div className="grid grid-cols-8 bg-card border-b border-[#1E1E1E]">
              <div className="p-4 text-muted-foreground text-xs font-bold tracking-widest uppercase border-r border-[#1E1E1E]">
                Horário
              </div>
              {days.map((day) => (
                <div
                  key={day}
                  className="p-4 text-white text-xs font-bold tracking-wider uppercase text-center border-r border-[#1E1E1E] last:border-r-0"
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Table Body */}
            {schedule.map((row, rowIndex) => (
              <div
                key={rowIndex}
                className="grid grid-cols-8 border-b border-[#1E1E1E] last:border-b-0 hover:bg-card transition-colors"
              >
                {/* Hours column */}
                <div className="p-4 text-muted-foreground font-semibold text-sm border-r border-[#1E1E1E] flex items-center">
                  {row.time}
                </div>

                {/* Day columns */}
                {dayKeys.map((dayKey) => {
                  const value = row[dayKey];
                  const isClosed = value === "Fechado";
                  const isEmpty = value === "";

                  return (
                    <div
                      key={dayKey}
                      className={`p-3 border-r border-[#1E1E1E] last:border-r-0 flex items-center justify-center ${
                        isClosed ? "bg-[#E53E3E]/8" : ""
                      }`}
                    >
                      {isClosed ? (
                        // "Fechado" — Red
                        <span className="text-[#E53E3E] text-xs font-semibold uppercase tracking-wider">
                          Fechado
                        </span>
                      ) : isEmpty ? (
                        // Empty slot — Gray pill
                        <span className="text-[#2A2A2A] text-sm">—</span>
                      ) : (
                        // Active class — White pill
                        <span className="bg-white text-[#0A0A0A] text-xs font-bold px-3 py-1.5 rounded-full whitespace-nowrap">
                          {value}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          <p className="text-center text-[#555555] text-sm mt-6">
            * Os horários estão sujeitos a alterações. Contacta-nos para
            confirmares.
          </p>
        </div>
      </div>
    </section>
  );
}
