export default function Footer() {
  return (
    <footer className="flex flex-col items-center gap-4 bg-petroleo px-5 py-10 text-center text-xs uppercase tracking-[0.2em] text-creme/70 md:px-10">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo-nx.png" alt="NX Boats Concept Store" className="h-14 w-auto" />
      <span>© NX Boats Concept Store · Desenvolvido por MarcosLab</span>
    </footer>
  );
}
