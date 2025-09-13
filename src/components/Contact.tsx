export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-cream-50">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-4">
            Schedule a Viewing
          </h2>
          <h3 className="text-xl md:text-2xl text-burgundy mb-6">
            Ready to Call This Home?
          </h3>
        </div>
        <p className="text-gray-600 mb-8 text-center text-lg leading-relaxed">
          Send a beautifully formatted email inquiry to our property manager with all the essential details included.
        </p>
        <div className="text-center">
          <button
  onClick={() => {
    window.location.href =
      "mailto:gracy@towellengineering.com?subject=Inquiry%20for%20Sumugha%20House%20Rental&body=Dear%20Mr.%20Srinivasan,%0D%0A%0D%0AI%20am%20interested%20in%20renting%20Sumugha%20House.%20Please%20provide%20more%20information%20about%20availability%20and%20viewing.%0D%0A%0D%0ARegards,%0D%0A[Your%20Name]";
  }}
  className="inline-block bg-gradient-to-r from-blue-600 to-indigo-700 
             text-white font-semibold py-3 px-8 rounded-lg 
             transition-all duration-300 ease-in-out 
             hover:from-indigo-500 hover:to-blue-600 
             hover:text-gray-100 hover:scale-105 hover:shadow-xl"
>
  Contact Mr. Balaji Srinivasan
</button>

        </div>
      </div>
    </section>
  );
}