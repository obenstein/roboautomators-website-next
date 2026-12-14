import Image from "next/image";
import Link from "next/link";

const Logo: React.FC<{ light?: boolean }> = ({ light = false }) => {
  return (
    <Link href="/" className="block ">
      <Image
        src="/images/logo/logo3.png"
        alt="RoboAutomators Logo"
        width={600}
        height={128}
        className={`object-contain w-36 sm:w-48 h-auto transition-[filter] duration-300 ${light ? "brightness-0 invert" : ""}`}
        quality={100}
        priority
      />
    </Link>
  );
};

export default Logo;
