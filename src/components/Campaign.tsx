export default function Campaign(){
    return (
    <section className="bg-[#0b0e17] text-white relative overflow-hidden">

      {/* Content */}
      <div className="max-w-6xl mx-auto px-6 md:px-16 py-24 grid md:grid-cols-2 gap-12 items-start">
        {/* LEFT TEXT */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
            Ready to Launch Your <span className="text-[#e83f5b]">Winning Campaign?</span>
          </h2>
          <p className="text-gray-300 mb-6 text-base">
            Get started today with Campaign Butler and receive:
          </p>

          <ul className="space-y-3 text-gray-300">
            <li className="flex items-start gap-3">
              <span className="text-[#e83f5b] mt-1.5">▶</span>
              <span><strong>Same-day</strong> domain and email setup</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[#e83f5b] mt-1.5">▶</span>
              <span><strong>Professional</strong> website within 72 hours</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[#e83f5b] mt-1.5">▶</span>
              <span><strong>Dedicated</strong> campaign strategist</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[#e83f5b] mt-1.5">▶</span>
              <span><strong>Complete</strong> onboarding and training</span>
            </li>
          </ul>
        </div>

        {/* RIGHT FORM */}
        <form className="bg-transparent flex flex-col gap-4">
          <input
            type="text"
            placeholder="First Name"
            className="bg-transparent border border-gray-600 rounded-md px-4 py-3 text-sm focus:outline-none focus:border-[#e83f5b]"
          />
          <input
            type="text"
            placeholder="Last Name"
            className="bg-transparent border border-gray-600 rounded-md px-4 py-3 text-sm focus:outline-none focus:border-[#e83f5b]"
          />
          <input
            type="email"
            placeholder="Email"
            className="bg-transparent border border-gray-600 rounded-md px-4 py-3 text-sm focus:outline-none focus:border-[#e83f5b]"
          />
          <input
            type="tel"
            placeholder="Phone Number (optional)"
            className="bg-transparent border border-gray-600 rounded-md px-4 py-3 text-sm focus:outline-none focus:border-[#e83f5b]"
          />

          {/* Checkbox */}
          <label className="flex items-start gap-2 text-gray-400 text-xs mt-1">
            <input type="checkbox" className="mt-1 accent-[#e83f5b]" />
            <span>
              I agree to receive text messages from Campaign Butler. By checking this box and providing your phone number,{" "}
              <a href="#" className="text-[#e83f5b] hover:underline">Read more...</a>
            </span>
          </label>

          {/* Button */}
          <button
            type="submit"
            className="bg-[#e83f5b] hover:bg-[#c8324b] transition px-6 py-3 mt-2 rounded-md font-semibold text-sm w-fit"
          >
            Launch My Campaign →
          </button>
        </form>
      </div>
    </section>
  );
}