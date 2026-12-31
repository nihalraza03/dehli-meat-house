import { Navbar } from "./components/Navbar";
import { HeroBanner } from "./components/HeroBanner";
import { MenuList } from "./components/MenuList";
import { OrderPanel } from "./components/OrderPanel";
import { Footer } from "./components/Footer";

const restaurant = {
  name: "Dehli Meat House",
  urduName: "دہلی میٹ ہاؤس",
  tagline: "Nihari, paya and qorma, cooked all night for your nashta.",
  address: "Burns Road, Karachi",
  hours: "Open 6 am to 1 am",
  steps: [
    { time: "10 pm", text: "Shank and bones go into the deg" },
    { time: "2 am", text: "Masala goes in, the flame goes low" },
    { time: "6 am", text: "The lid comes off, first bowls go out" },
  ],
};

function App() {
  return (
    <div id="home" className="min-h-screen bg-pyaz text-ink">
      <Navbar name={restaurant.name} urduName={restaurant.urduName} />
      <HeroBanner restaurant={restaurant} />
      <main className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 px-5 py-12 lg:grid-cols-[1fr_22rem] lg:px-8">
        <MenuList />
        <OrderPanel />
      </main>
      <Footer name={restaurant.name} address={restaurant.address} hours={restaurant.hours} />
    </div>
  );
}

export default App;
