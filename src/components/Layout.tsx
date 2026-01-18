import Footer from "./Footer";
import Header from "./Header";

const Layout = (props: any) => {
  const { children } = props;

  return (
    <div className="container mx-auto border-1">
      <Header />
      {children}
      <Footer />
    </div>
  );
};

export default Layout;
