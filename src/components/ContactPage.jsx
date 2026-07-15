import { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Form submitted:", form);
    setSubmitted(true);
  }

  return (
    <section className="max-w-5xl mx-auto px-6 md:px-12 py-16 grid grid-cols-1 md:grid-cols-2 gap-12">
      <div>
        <h1 className="text-2xl font-bold text-white mb-2">Get In Touch</h1>
        <p className="text-sm text-gray-400 mb-8 max-w-sm">
          Have a project in mind or just want to say hi? Send a message, or
          reach out directly below.
        </p>

        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3 text-sm text-gray-300">
            <span className="w-9 h-9 rounded-lg bg-violet-500/10 border border-violet-400/20 flex items-center justify-center shrink-0">
              <Mail size={16} className="text-violet-300" />
            </span>
            nadarprinceraj093@gmail.com
          </div>
          <div className="flex items-center gap-3 text-sm text-gray-300">
            <span className="w-9 h-9 rounded-lg bg-rose-500/10 border border-rose-400/20 flex items-center justify-center shrink-0">
              <Phone size={16} className="text-rose-300" />
            </span>
            +91 7021310458
          </div>
          <div className="flex items-center gap-3 text-sm text-gray-300">
            <span className="w-9 h-9 rounded-lg bg-amber-500/10 border border-amber-400/20 flex items-center justify-center shrink-0">
              <MapPin size={16} className="text-amber-300" />
            </span>
            Mumbai, India
          </div>
        </div>
      </div>

      <div>
        {submitted ? (
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 text-center">
            <p className="text-white font-semibold">Thanks, {form.name || "there"}!</p>
            <p className="text-sm text-gray-400 mt-2">
              Your message has been received. I'll get back to you soon.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="text"
              name="name"
              placeholder="Your name"
              value={form.name}
              onChange={handleChange}
              required
              className="bg-white border border-white/10 rounded-md px-4 py-3 text-sm text-[#1a1030] focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
            <input
              type="email"
              name="email"
              placeholder="Your email"
              value={form.email}
              onChange={handleChange}
              required
              className="bg-white border border-white/10 rounded-md px-4 py-3 text-sm text-[#1a1030] focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
            <textarea
              name="message"
              placeholder="Your message"
              value={form.message}
              onChange={handleChange}
              required
              rows={5}
              className="bg-white border border-white/10 rounded-md px-4 py-3 text-sm text-[#1a1030] focus:outline-none focus:ring-2 focus:ring-amber-400 resize-none"
            />
            <button
              type="submit"
              className="bg-gradient-to-r from-amber-400 to-amber-500 text-[#241442] text-xs font-bold tracking-widest px-6 py-3 rounded-md hover:from-amber-300 hover:to-amber-400 transition-all self-start shadow-md shadow-amber-900/30"
            >
              SEND MESSAGE
            </button>
          </form>
        )}
      </div>
    </section>
  );
}