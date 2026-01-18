import Link from "next/link";

const Header = () => {
  return (
    <div className="flex flex-row">
      <div>Logo</div>
      <div>
        <Link href={"/about"}>about</Link>
      </div>
      <div>Avatar</div>
    </div>
  );
};

export default Header;
