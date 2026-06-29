import { FooterCopyright } from "./FooterCopyright";
import { FooterLinks } from "./FooterLinks";

export function Footer() {
  return (
    <footer className="mt-12 border-t py-16 text-center">
      <div className="flex justify-center gap-3 text-3xl font-bold">
        <img src="/assets/icons/Logo.png" width={42} height={42} alt="" />
        Booky
      </div>
      <p className="mx-auto mt-5 max-w-3xl">
        Discover inspiring stories & timeless knowledge, ready to borrow anytime. Explore online or visit our nearest library branch.
      </p>
      <b className="mt-8 block">Follow on Social Media</b>
      <FooterLinks />
      <FooterCopyright />
    </footer>
  );
}
