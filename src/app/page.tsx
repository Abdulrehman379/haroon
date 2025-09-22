"use client"
import React, { useState } from "react"

const Page: React.FC = () => {
  const [activePage, setActivePage] = useState<"home" | "about" | "contact">("home")

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-teal-100 text-gray-800 font-sans flex flex-col">
      <header className="bg-white shadow-md fixed top-0 w-full z-10">
        <nav className="flex justify-center gap-8 p-4 font-semibold text-lg">
          <button onClick={() => setActivePage("home")} className={`${activePage === "home" ? "text-teal-600 border-b-2 border-teal-600" : "text-gray-700"} hover:text-teal-600`}>🏠 Home</button>
          <button onClick={() => setActivePage("about")} className={`${activePage === "about" ? "text-teal-600 border-b-2 border-teal-600" : "text-gray-700"} hover:text-teal-600`}>ℹ️ About</button>
          <button onClick={() => setActivePage("contact")} className={`${activePage === "contact" ? "text-teal-600 border-b-2 border-teal-600" : "text-gray-700"} hover:text-teal-600`}>📞 Contact</button>
        </nav>
      </header>

      <main className="flex-1 pt-28 px-6">
        {activePage === "home" && (
          <section className="max-w-5xl mx-auto text-center space-y-6">
            <h1 className="text-5xl font-extrabold text-teal-600">Abdul Rehman's Portfolio</h1>
            <p className="text-lg text-gray-700">Teal theme, modern and minimalistic.</p>
            <img src="https://images.unsplash.com/photo-1487017159836-4e23ece2e4cf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" alt="Teal workspace" className="mx-auto rounded-2xl shadow-2xl w-full max-w-3xl"/>
          </section>
        )}
        {activePage === "about" && (
          <section className="max-w-3xl mx-auto text-center space-y-4">
            <h2 className="text-4xl font-bold text-teal-600">About Abdul Rehman</h2>
            <p className="text-gray-700">Passionate developer focusing on modern UI/UX.</p>
          </section>
        )}
        {activePage === "contact" && (
          <section className="max-w-3xl mx-auto text-center space-y-4">
            <h2 className="text-4xl font-bold text-teal-600">Contact</h2>
            <p className="text-gray-700">📧 abdulrehmanbhatti976@gmail.com</p>
            <p className="text-gray-700">📞 345 8229007</p>
          </section>
        )}
      </main>
    </div>
  )
}

export default Page
