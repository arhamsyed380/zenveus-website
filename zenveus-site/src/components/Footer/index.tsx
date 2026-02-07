import Link from "next/link";
import Container from "../Container";
import LinksContainer from "./LinksContainer";
import SocialLinks from "./SocialLinks";

const Footer = () => {
  return (
    <footer>
      <Container className="border-t border-secondary-gray pt-16 lg:pt-24 pb-7 lg:pb-12">
        <LinksContainer />

        <div className="mt-9 lg:mt-12 bg-primary rounded-lg lg:rounded-2xl py-5 lg:py-7 px-5 lg:px-8 flex lg:items-center justify-between max-lg:flex-col gap-y-2.5 max-w-full 2xl:max-w-screen-xl mx-auto">
          <p className="text-white text-sm lg:text-base">
            &copy; {new Date().getFullYear()} Zenveus. All Rights Reserved.
          </p>
          <SocialLinks className="hidden lg:flex" />
          <div className="flex gap-x-4">
            <Link href={"/toc"}>
              <p className="text-white text-sm lg:text-base">
                Terms of Services
              </p>
            </Link>
            <div className="w-[1px] h-auto bg-white" />
            <Link href={"/privacy-policy"}>
              <p className="text-white text-sm lg:text-base">Privacy Policy</p>
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
