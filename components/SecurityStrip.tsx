import { Lock, Shield, KeyRound, ClipboardList, Cloud } from "lucide-react";

const badges = [
  { icon: Lock, label: "GDPR Compliant" },
  { icon: Shield, label: "Data Encrypted at Rest" },
  { icon: KeyRound, label: "Secure Authentication" },
  { icon: ClipboardList, label: "Full Audit Trail" },
  { icon: Cloud, label: "Secure Cloud Hosting" },
];

export default function SecurityStrip() {
  return (
    <section id="security" className="py-12 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: "#EEF2F7" }}>
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-wrap justify-center gap-3">
          {badges.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2 bg-white border border-border rounded-[8px] px-4 py-2.5 text-sm font-medium text-text-dark shadow-sm"
            >
              <Icon size={15} className="text-teal flex-shrink-0" strokeWidth={1.75} />
              {label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
