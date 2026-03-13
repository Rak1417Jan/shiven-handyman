const CERTS = [
  {
    name: "Plumbing License",
    number: "PL-1234-2024",
    expiry: "31 Dec 2025",
    file: "View PDF",
    status: "Verified"
  },
  {
    name: "GST Certificate",
    number: "27ABCDE1234F1Z5",
    expiry: "Lifetime",
    file: "View PDF",
    status: "Verified"
  },
  {
    name: "ID Proof (Aadhar)",
    number: "XXXX-XXXX-1234",
    expiry: "Lifetime",
    file: "View",
    status: "Verified"
  },
  {
    name: "Insurance Certificate",
    number: "INS-789-2024",
    expiry: "30 Jun 2024",
    file: "View PDF",
    status: "Pending"
  }
];

export default function SubscriberCertificationsPage() {
  return (
    <div className="space-y-5 text-xs">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-lg font-semibold">Certifications &amp; Licenses</h1>
          <p className="text-xs text-muted-foreground">
            Keep your documents up to date to build trust with customers. Static UI.
          </p>
        </div>
        <button className="rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground">
          + Upload document
        </button>
      </header>

      <section className="space-y-3 rounded-xl border bg-card p-4">
        <div className="grid grid-cols-[1.3fr,1fr,0.9fr,0.8fr,0.8fr] gap-2 border-b pb-2 text-[11px] text-muted-foreground">
          <span>Document name</span>
          <span>Document number</span>
          <span>Expiry</span>
          <span>File</span>
          <span>Status</span>
        </div>
        <div className="space-y-1">
          {CERTS.map((c) => (
            <div
              key={c.name}
              className="grid grid-cols-[1.3fr,1fr,0.9fr,0.8fr,0.8fr] gap-2 rounded-lg bg-muted/60 px-2 py-2 text-[11px]"
            >
              <span className="font-medium text-foreground">{c.name}</span>
              <span>{c.number}</span>
              <span>{c.expiry}</span>
              <span className="text-primary">{c.file}</span>
              <span className={c.status === "Verified" ? "text-green-600" : "text-yellow-600"}>
                {c.status}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

