import React from 'react';

export function ContactForm() {
  return (
    <section id="contact" className="max-w-2xl mx-auto my-20 px-4">
      <div className="bg-gray-100 p-8 rounded-2xl shadow-[8px_8px_16px_#d1d9e6,_-8px_-8px_16px_#ffffff]">
        <h2 className="text-2xl font-bold text-gray-800 mb-2 text-center">Get In Touch</h2>
        <p className="text-gray-500 text-sm text-center mb-8">Have a project idea? Drop a message below!</p>
        
        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-2 ml-1">Name</label>
            <input type="text" className="w-full p-3 rounded-xl bg-gray-100 text-gray-800 outline-none transition-all duration-200 shadow-[inset_3px_3px_6px_#d1d9e6,_inset_-3px_-3px_6px_#ffffff] focus:shadow-[inset_1px_1px_2px_#d1d9e6,_inset_-1px_-1px_2px_#ffffff]" placeholder="John Doe" required />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-2 ml-1">Email</label>
            <input type="email" className="w-full p-3 rounded-xl bg-gray-100 text-gray-800 outline-none transition-all duration-200 shadow-[inset_3px_3px_6px_#d1d9e6,_inset_-3px_-3px_6px_#ffffff] focus:shadow-[inset_1px_1px_2px_#d1d9e6,_inset_-1px_-1px_2px_#ffffff]" placeholder="john@example.com" required />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-2 ml-1">Message</label>
            <textarea rows="4" className="w-full p-3 rounded-xl bg-gray-100 text-gray-800 outline-none transition-all duration-200 shadow-[inset_3px_3px_6px_#d1d9e6,_inset_-3px_-3px_6px_#ffffff] focus:shadow-[inset_1px_1px_2px_#d1d9e6,_inset_-1px_-1px_2px_#ffffff]" placeholder="Tell me about your project..." required></textarea>
          </div>

          <button type="submit" className="w-full py-3.5 rounded-xl bg-gray-100 text-blue-600 font-bold shadow-[4px_4px_8px_#d1d9e6,_-4px_-4px_8px_#ffffff] active:shadow-[inset_2px_2px_4px_#d1d9e6,_inset_-2px_-2px_4px_#ffffff] active:scale-99 transition-all duration-150">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
