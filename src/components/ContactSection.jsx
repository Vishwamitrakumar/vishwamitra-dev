
import {
  Mail,
  Phone,
  MapPin,
  ArrowUp,
  Send,
} from "lucide-react";
import emailjs from "@emailjs/browser";
import { useState } from "react";

export default function ContactSection() {

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  const [formData, setFormData] = useState({
    from_name: "",
    from_email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);


  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const sendEmail = async () => {
    try {
      setLoading(true);

      await emailjs.send(
        serviceId,
        templateId,
        formData,
        publicKey
      );

      alert("Message Sent Successfully!");

      setFormData({
        from_name: "",
        from_email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error(error);
      alert("Failed to send message");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-[#040816] px-4 py-10">
      <div className="max-w-7xl mx-auto">

        {/* Main Container */}
        <div
          className="
            bg-[#050B1D]
            border border-[#0A2147]
            rounded-[24px]
            p-6 md:p-8

            shadow-[0_0_15px_rgba(0,80,255,0.08)]

            hover:border-[#1E40AF]
            active:border-[#1E40AF]

            transition-all
            duration-300
          "
        >
          {/* Top Section */}
          <div className="grid lg:grid-cols-[0.9fr_1.3fr_0.8fr] gap-6">

            {/* Left Content */}
            <div>
              <p className="text-purple-400 text-xs font-semibold uppercase tracking-widest mb-3">
                LET'S CONNECT
              </p>

              <h2 className="text-white text-3xl font-bold leading-tight mb-4">
                Let's Build Something
                <br />
                Great Together!
              </h2>

              <p className="text-gray-400 text-sm leading-7">
                Actively seeking Full Stack Developer opportunities to build impactful products, solve real-world challenges, and grow as a developer. 🚀
              </p>
            </div>

            {/* Contact Form */}
            <div
              className="
                bg-[#091428]
                border border-[#12213D]
                rounded-2xl
                p-5

                hover:border-purple-500
                active:border-purple-500

                transition-all
                duration-300
              "
            >
              <div className="grid md:grid-cols-2 gap-4">

                <div>
                  <label className="text-gray-300 text-sm block mb-2">
                    Your Name
                  </label>

                  <input
                    type="text"
                    placeholder="Enter your name"
                    name="from_name"
                    value={formData.from_name}
                    onChange={handleChange}
                    className="
                      w-full
                      bg-[#050B1D]
                      border border-[#12213D]
                      rounded-lg
                      px-4
                      py-3
                      text-white
                      text-sm

                      focus:border-purple-500
                      outline-none
                    "
                  />
                </div>

                <div>
                  <label className="text-gray-300 text-sm block mb-2">
                    Your Email
                  </label>

                  <input
                    type="email"
                    placeholder="Enter your email"
                    name="from_email"
                    value={formData.from_email}
                    onChange={handleChange}
                    className="
                      w-full
                      bg-[#050B1D]
                      border border-[#12213D]
                      rounded-lg
                      px-4
                      py-3
                      text-white
                      text-sm

                      focus:border-purple-500
                      outline-none
                    "
                  />
                </div>

                <div>
                  <label className="text-gray-300 text-sm block mb-2">
                    Subject
                  </label>

                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What's this about?"
                    className="
                      w-full
                      bg-[#050B1D]
                      border border-[#12213D]
                      rounded-lg
                      px-4
                      py-3
                      text-white
                      text-sm

                      focus:border-purple-500
                      outline-none
                    "
                  />
                </div>

                <div>
                  <label className="text-gray-300 text-sm block mb-2">
                    Message
                  </label>

                  <input
                    type="text"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project..."
                    className="
                      w-full
                      bg-[#050B1D]
                      border border-[#12213D]
                      rounded-lg
                      px-4
                      py-3
                      text-white
                      text-sm

                      focus:border-purple-500
                      outline-none
                    "
                  />
                </div>
              </div>

              <button
                onClick={sendEmail}
                disabled={loading}
                className={`
    mt-5 w-full py-3 rounded-xl  corsor-pointer
    bg-gradient-to-r from-blue-500 to-purple-500
    text-white font-medium
    flex items-center justify-center gap-2
    transition-all duration-300
    ${loading
                    ? "opacity-70 cursor-not-allowed"
                    : "hover:opacity-90 hover:-translate-y-1 active:scale-95"
                  }
  `}
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send size={16} />
                  </>
                )}
              </button>
            </div>

            {/* Right Info Card */}
            <div
              className="
                bg-[#091428]
                border border-[#12213D]
                rounded-2xl
                p-5

                hover:border-purple-500
                active:border-purple-500

                transition-all
                duration-300
              "
            >
              <div className="space-y-5">

                <div className="flex gap-3">
                  <Mail className="text-purple-400" size={18} />
                  <div>
                    <p className="text-white text-sm">Email</p>
                    <p className="text-gray-400 text-xs">
                      kumarvishwamitra14@gmail.com
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Phone className="text-purple-400" size={18} />
                  <div>
                    <p className="text-white text-sm">Phone</p>
                    <p className="text-gray-400 text-xs">
                      +91 7281828802
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <MapPin className="text-purple-400" size={18} />
                  <div>
                    <p className="text-white text-sm">Location</p>
                    <p className="text-gray-400 text-xs">
                      Pratap Nagar, Jaipur, Rajasthan
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full mt-1" />

                  <div>
                    <p className="text-white text-sm">
                      Availability
                    </p>

                    <p className="text-green-400 text-xs">
                      Available for new opportunities
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </div>


        </div>

      </div>
    </section>
  );
}

