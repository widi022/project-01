import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTiktok } from "react-icons/fa6";

const links = [
  { label: "Facebook", icon: FaFacebookF },
  { label: "Instagram", icon: FaInstagram },
  { label: "LinkedIn", icon: FaLinkedinIn },
  { label: "TikTok", icon: FaTiktok },
];

export function FooterLinks() {
  return (
    <div className="mt-4 flex justify-center gap-3">
      {links.map(({ label, icon: Icon }) => (
        <a
          key={label}
          href="#"
          aria-label={label}
          className="grid size-9 place-items-center rounded-full border border-slate-200 text-lg text-[#080b13] transition hover:border-[#1C65DA] hover:text-[#1C65DA]"
        >
          <Icon aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}
