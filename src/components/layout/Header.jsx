import Link from "next/link";

export default function Header() {
  return (
    <header
      className="md:hidden sticky top-0 z-30 flex items-center justify-between"
      style={{
        height: 56,
        padding: "0 16px",
        background: "rgba(250,250,252,0.92)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--hairline)",
      }}
    >
   <Link
     href="/"
     aria-label="Cyber Safety Hub home"
     style={{ display: "inline-flex", alignItems: "center", gap: 10 }}
    >
       <img
         src="/Logo.png"
         alt=""
         width={32}
         height={32}
         style={{ objectFit: "contain", flexShrink: 0 }}
       />
      <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: "-0.01em" }}>
        Cyber Safety Hub
      </div>
   </Link>
      
     
    </header>
  );
}
