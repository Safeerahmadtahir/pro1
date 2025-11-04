const Home = () => {
  return (
    <div className="text-center space-y-8">
      <div className="relative w-full h-80 overflow-hidden rounded-2xl shadow-lg">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
          alt="River"
          className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
        />
      </div>
      <h1 className="text-4xl font-bold text-riverBlue animate-fadeIn">Welcome to Riverweb</h1>
      <p className="text-lg text-gray-700 max-w-2xl mx-auto">
      Rivers are the lifelines of nature — flowing gracefully through mountains, forests, and valleys, they bring life wherever they go. Their calm yet powerful currents nourish lands, support wildlife, and sustain communities. A river’s gentle rhythm reminds us of balance and continuity — to move forward steadily, adapt with change, and stay connected to the source of life.
      </p>
      <a href="/about" className="btn">Learn More</a>
    </div>
  );
};

export default Home;
