import Link from 'next/link';
import { servicesData } from '@/data/services';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingButtons from '@/components/FloatingButtons';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'All Dental Services | ToothLuxe Gandhinagar',
  description:
    'Explore all dental services at Toothluxe — from Implants and Braces to Aligners, Veneers, and Full Mouth Reconstruction.',
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      {/* Hero Banner */}
      <div className="relative bg-primary text-white pt-32 pb-16 text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(200,169,106,0.2),_transparent_60%)]" />
        <div className="container mx-auto px-4 relative z-10">
          <p className="text-accent font-poppins font-medium tracking-widest uppercase text-sm mb-3">
            What We Offer
          </p>
          <h1 className="text-4xl md:text-5xl font-playfair font-bold mb-4">All Dental Services</h1>
          <p className="font-poppins text-white/80 max-w-2xl mx-auto text-lg">
            At Toothluxe Dental &amp; Implant Centre, we provide the full spectrum of modern dental care
            — delivered with a premium, gentle touch.
          </p>
          <div className="flex items-center justify-center gap-4 text-accent mt-6 text-xl before:content-[''] before:h-px before:bg-accent before:flex-1 before:max-w-[60px] before:opacity-50 after:content-[''] after:h-px after:bg-accent after:flex-1 after:max-w-[60px] after:opacity-50">
            ✦
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group bg-white rounded-2xl overflow-hidden flex flex-col shadow-[0_4px_20px_-5px_rgba(0,0,0,0.06)] border border-black/5 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_-10px_rgba(47,111,237,0.15)]"
              >
                <div className="relative w-full aspect-[4/3] overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>
                <div className="p-7 flex flex-col flex-grow">
                  <h2 className="font-playfair text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {service.title}
                  </h2>
                  <p className="font-poppins text-muted-foreground text-sm leading-relaxed flex-grow">
                    {service.description}
                  </p>
                  <p className="mt-5 font-poppins font-semibold text-accent group-hover:text-primary transition-colors inline-flex items-center gap-1">
                    Learn More <span className="transition-transform group-hover:translate-x-1">→</span>
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="bg-primary py-16 text-center text-white">
        <div className="container mx-auto px-4">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-4">
            Ready to transform your smile?
          </h2>
          <p className="font-poppins text-white/80 max-w-xl mx-auto mb-8">
            Book a free consultation today and let our experts design your ideal treatment plan.
          </p>
          <Link
            href="/#appointment"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-accent text-white font-semibold font-poppins transition-all duration-300 hover:bg-white hover:text-primary hover:-translate-y-1 shadow-lg"
          >
            Book Appointment →
          </Link>
        </div>
      </section>

      <Footer />
      <FloatingButtons />
    </>
  );
}
