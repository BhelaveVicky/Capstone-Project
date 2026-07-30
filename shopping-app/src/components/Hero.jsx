import { useNavigate } from "react-router-dom";



function Hero() {
    const navigate = useNavigate();

  return (
    <section className="bg-blue-600 text-white">

      <div className="max-w-7xl mx-auto px-8 py-24 flex items-center justify-between">

        <div>

          <h1 className="text-5xl font-bold mb-5">
            Welcome To ShopEasy
          </h1>

          <p className="text-lg mb-8">
            Buy the latest fashion, electronics and accessories.
          </p>
 <button
      onClick={() => navigate("/products")}
      className="bg-white text-blue-600 px-8 py-4 rounded-xl"
    >
      Shop Now
    </button>

        </div>

        <img
          src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
          className="w-[450px] rounded-xl shadow-lg"
          alt="Hero"
        />

      </div>

    </section>
  );
}

export default Hero;