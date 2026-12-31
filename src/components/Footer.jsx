export function Footer({ name, address, hours }) {
  return (
    <footer className="bg-plum-dark px-5 py-8 text-center text-lg text-white">
      <p className="font-bold">
        {name}, {address}
      </p>
      <p className="text-white/80">{hours}</p>
    </footer>
  );
}
