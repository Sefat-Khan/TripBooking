import AllPayment from "./components/AllPayment";
import BestTravel from "./components/BestTravel";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import MoreFeatured from "./components/MoreFeatured";
import Our_featured from "./components/Our_featured";
import Popular_destination from "./components/Popular_destination";
import TopRated from "./components/TopRated";

function App() {
  return (
    <>
      <Header />
      <Hero />
      <Popular_destination />
      <Our_featured />
      <MoreFeatured />
      <TopRated />
      <BestTravel />
      <AllPayment />
      <Footer />
    </>
  );
}

export default App;
