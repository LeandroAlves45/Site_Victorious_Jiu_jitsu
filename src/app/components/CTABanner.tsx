// CTABanner.tsx

export function CTABanner() {
  const scrollToContact = () => {
    const element = document.querySelector("#contacto");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="py-20 bg-white relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, transparent, transparent 20px, #000000 20px, #000000 40px)",
        }}
      />

      <div className="max-w-360 mx-auto px-20 text-center relative z-10">
        <h2 className="font-['Bebas_Neue'] text-[#0A0A0A] uppercase mb-4">
          Experimenta uma aula grátis!
        </h2>
        <p className="text-[#444444] text-lg mb-10 font-medium">
          Sem compromisso. Vem conhecer-nos.
        </p>

        <button
          onClick={scrollToContact}
          className="bg-[#0A0A0A] text-white px-12 py-5 rounded text-sm font-bold tracking-widest uppercase hover:bg-[#333333] transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
        >
          Marcar Agora
        </button>
      </div>
    </div>
  );
}
