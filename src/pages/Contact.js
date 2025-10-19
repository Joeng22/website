export default function Contact() {
    return (
      <div className="max-w-xl mx-auto mt-12 p-6 bg-white shadow rounded">
        <h2 className="text-2xl font-bold mb-4 text-blue-900">Get in Touch</h2>
        <form action="https://formspree.io/f/meordjql" method="POST" className="space-y-4">
        <input type="text" name="name" placeholder="Name" className="w-full p-2 border rounded" required />
        <input type="email" name="email" placeholder="Email" className="w-full p-2 border rounded" required />
        <textarea name="message" placeholder="Your message" rows="5" className="w-full p-2 border rounded" required></textarea>
        <button type="submit" className="bg-blue-900 text-white px-4 py-2 rounded hover:bg-blue-700">Send</button>
        </form>
      </div>
    );
  }

