import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header";

type MainLayoutProps = {
  children: React.ReactNode;
};

const MainLayout = ({ children }: MainLayoutProps) => {
  return (
    <div className="isolate flex min-h-svh flex-col">
      <Header />
      <main id="skip-nav" tabIndex={-1} className="relative isolate w-full flex-1 outline-none">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
