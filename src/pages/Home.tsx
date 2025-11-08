import Banner from "../components/Banner";
import LinkTree from "../components/LinkTree";
import Title from "../components/Title";
import Navbar from "../components/Navbar";

function Home() {
  return (
    <main>
      
      <Navbar/>
      <div className="flex flex-col items-center">
        <div className="pt-24 pb-24 max-x-md mx-auto">
        <div className="pt-24 pb-24 max-w-md mx-auto p-6 space-y-6">
          <Banner />
          <Title/>
          <LinkTree/>
        </div>
          
      </div>

        </div>
    </main>
  );
}

export default Home;