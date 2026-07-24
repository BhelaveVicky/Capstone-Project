import Hero from "../components/Hero";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Hero />

      <div className="max-w-7xl mx-auto py-16">

        <h2 className="text-4xl font-bold text-center mb-10">
          Featured Categories
        </h2>

        <div className="grid md:grid-cols-4 gap-6">

          <div className="bg-white shadow rounded-xl p-8 text-center">
            <img
              src="https://cdn-icons-png.flaticon.com/512/1040/1040230.png"
              className="w-20 mx-auto"
              alt=""
            />
            <h3 className="mt-4 font-bold">Fashion</h3>
          </div>

          <div className="bg-white shadow rounded-xl p-8 text-center">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3659/3659899.png"
              className="w-20 mx-auto"
              alt=""
            />
            <h3 className="mt-4 font-bold">Electronics</h3>
          </div>

          <div className="bg-white shadow rounded-xl p-8 text-center">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3081/3081559.png"
              className="w-20 mx-auto"
              alt=""
            />
            <h3 className="mt-4 font-bold">Shoes</h3>
          </div>

          <div className="bg-white shadow rounded-xl p-8 text-center">
            <img
              src="https://cdn-icons-png.flaticon.com/512/2553/2553691.png"
              className="w-20 mx-auto"
              alt=""
            />
            <h3 className="mt-4 font-bold">Accessories</h3>
          </div>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default Home;