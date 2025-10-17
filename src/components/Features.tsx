export default function Features(){
    return (
    <section className="bg-white text-[#0b0e17] px-6 md:px-16 py-20 relative">
      <div className="max-w-6xl mx-auto flex flex-col gap-24">
        {/* Row 1 - Challenge */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Image */}
          <div className="flex justify-center">
            <img
              src="/images/challenge-illustration.png"
              alt="Campaign Challenge"
              className="w-full max-w-md drop-shadow-lg"
            />
          </div>

          {/* Right Text */}
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              The Campaign Challenge
            </h2>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              Modern campaigns face a complex set of challenges — from data
              management and online engagement to field coordination and digital
              advertising. Without the right tools, managing all of these moving
              parts can be overwhelming and inefficient.
            </p>
          </div>
        </div>

        {/* Row 2 - Solution */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Text */}
          <div className="order-2 md:order-1">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              The Campaign Butler Solution
            </h2>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              Campaign Butler brings everything together — providing a
              centralized platform that simplifies communication, enhances data
              visibility, and automates workflows. Empower your team with tools
              built specifically for modern campaigning success.
            </p>
          </div>

          {/* Right Image */}
          <div className="order-1 md:order-2 flex justify-center">
            <img
              src="/images/solution-illustration.png"
              alt="Campaign Butler Solution"
              className="w-full max-w-md drop-shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}