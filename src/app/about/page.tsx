const About = () => {
  return (
    <div className="space-y-6 text-center">
      <h1 className="text-3xl font-bold text-riverBlue">About RiverFlow</h1>
      <p className="text-gray-700 max-w-2xl mx-auto">
        RiverFlow is inspired by the smooth flow of water — calm, adaptive, and ever-moving.
        This site is built using Next.js 15, TypeScript, and Tailwind CSS for simplicity and performance.
      </p>
      <img
        src="https://images.unsplash.com/photo-1506744038136-46273834b3fb"
        alt="Nature river"
        className="rounded-xl shadow-lg w-full max-w-3xl mx-auto transition-transform duration-700 hover:scale-105"
      />
    </div>
  );
};

export default About;
