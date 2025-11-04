const Contact = () => {
  return (
    <div className="text-center space-y-6">
      <h1 className="text-3xl font-bold text-riverBlue">Contact Us</h1>
      <p className="text-gray-700 max-w-xl mx-auto">
        We'd love to hear from you! Whether it's feedback, collaboration, or just to say hello —
        reach out anytime.
      </p>
      <form className="max-w-md mx-auto space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-riverBlue"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-riverBlue"
        />
        <textarea
          placeholder="Your Message"
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-riverBlue"
          rows={4}
        ></textarea>
        <button type="submit" className="btn w-full">Send Message</button>
      </form>
    </div>
  );
};

export default Contact;
