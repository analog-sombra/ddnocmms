import Image from "next/image";

const Header = () => {
  return (
    <header className="border-b border-slate-300 bg-white shadow-sm">
      <div className="mx-auto w-full max-w-7xl px-4 py-4 md:px-6">
        <div className="flex items-center justify-between gap-4 md:gap-6">
          <div className="flex items-center gap-3 shrink-0">
            <div className="relative h-12 w-12 md:h-16 md:w-16 overflow-hidden rounded-full ring-2 ring-slate-200">
              <Image
                src="/pcc_logo.jpg"
                alt="PCC Logo"
                fill
                className="object-cover"
              />
            </div>
            <div className="hidden sm:block">
              <p className="text-xs md:text-sm font-semibold text-slate-800">
                Pollution Control Committee
              </p>
              <p className="text-xs text-slate-600">
                Daman & Diu and Dadra & Nagar Haveli
              </p>
            </div>
          </div>

          <div className="flex-1 text-center">
            <h1 className="text-balance text-sm md:text-2xl lg:text-3xl font-bold tracking-tight text-slate-900">
              Pollution Control Committee
            </h1>
            <p className="hidden sm:block mt-1 text-xs md:text-sm text-slate-600">
              U.T. Administration of Dadra & Nagar Haveli and Daman & Diu.
            </p>
          </div>

          <div className="shrink-0">
            <div className="relative h-12 w-10 md:h-16 md:w-12">
              <Image
                src="/emblem.png"
                alt="Government Emblem"
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;