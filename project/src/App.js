import React from "react";

export default function LandingPage() {
  return (
    <div className="min-h-screen w-full bg-white text-gray-900 font-sans pt-20">

      {/* ================= NAVBAR ================= */}
     <nav className="navbar navbar-expand-sm bg-light fixed-top px-4 shadow-sm"> <div className="navbar-brand"> <span className="text-xl font-bold text-black">Positivus</span> </div> <ul className="navbar-nav mx-auto gap-4"> <li className="nav-item"> <a className="nav-link" href="#">About Us</a> </li> <li className="nav-item"> <a className="nav-link" href="#">Services</a> </li> <li className="nav-item"> <a className="nav-link" href="#">Use Cases</a> </li> <li className="nav-item"> <a className="nav-link" href="#">Pricing</a> </li> <li className="nav-item"> <a className="nav-link" href="#">Blog</a> </li> </ul> {/* Oval Button inside Navbar */} <button className="bg-black text-white px-4 py-2 rounded-pill text-sm ms-3"> Request a Quote </button> </nav>

      {/* ================= HERO SECTION ================= */}
      <section className="px-6 md:px-32 py-32 grid md:grid-cols-2 gap-10 items-center">
        <div className="md:ml-10">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight"><br/><br/>
            Navigating the<br />
            digital landscape<br/>
            for success
          </h1>
          <p className="mt-6 text-gray-600">
            Our digital marketing agency helps businesses grow by using 
            data-driven strategies and modern marketing methods.
          </p>
          <button className="mt-8 bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition">
            Get a consultation
          </button>
        </div>

        <div className="flex flex-col gap-6">
          <img src="PRO.jpg" alt="Hero Illustration" className="w-full h-auto rounded-lg" />
          <img src="Pro2.jpg" alt="Hero Illustration" className="w-full h-auto rounded-lg" />
        </div>
      </section>

      {/* ================= SERVICES SECTION ================= */}
      <section className="px-6 md:px-32 py-20">
        <h2 className="text-3xl font-bold mb-12 text-right md:text-right">Services</h2>

        <img src="Pro3.jpg" alt="Hero Illustration" className="w-full h-auto rounded-lg" />
      </section>

      {/* ================= CONTACT SECTION ================= */}
      <section className="px-6 md:px-32 py-20 bg-gray-100 rounded-3xl mt-16 text-center">
        <h3 className="text-3xl font-bold mb-4">Let's make things happen</h3>
        <p className="text-gray-700 mb-8">
          Contact us today to learn more about how our digital marketing services can
          help your business grow.
        </p>
        <button className="bg-black text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition">
          Get your free proposal
        </button>
      </section>

    </div>
  );
}
