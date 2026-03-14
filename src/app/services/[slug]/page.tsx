import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getServiceBySlug, servicesData } from '@/data/services';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingButtons from '@/components/FloatingButtons';
import type { Metadata } from 'next';
import { CheckCircle2, Clock, User, ChevronRight } from 'lucide-react';

// Generate static paths for all services
export async function generateStaticParams() {
  return servicesData.map((s) => ({ slug: s.slug }));
}

type Props = {
  params: Promise<{ slug: string }>;
};

// Generate metadata per service
export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: `${service.title} | ToothLuxe Dental Clinic`,
    description: service.introduction.slice(0, 160),
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <>
      <Navbar />

      {/* ── Hero Banner ─────────────────────────────────────────── */}
      <div className="relative min-h-[50vh] md:min-h-[55vh] flex items-end overflow-hidden pt-24">
        <img
          src={service.heroImage}
          alt={service.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />
        <div className="container mx-auto px-4 md:px-8 lg:px-12 relative z-10 pb-12">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-white/60 text-sm font-poppins mb-4">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight size={14} />
            <Link href="/services" className="hover:text-white transition-colors">Services</Link>
            <ChevronRight size={14} />
            <span className="text-white">{service.title}</span>
          </nav>
          <p className="text-accent font-poppins font-semibold tracking-widest uppercase text-sm mb-2">
            Toothluxe Dental Services
          </p>
          <h1 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            {service.title}
          </h1>
          <p className="font-poppins text-white/80 text-lg md:text-xl max-w-2xl">
            {service.tagline}
          </p>
        </div>
      </div>

      {/* ── Main Content ─────────────────────────────────────────── */}
      <div className="bg-white">
        <div className="container mx-auto px-4 md:px-8 lg:px-12 py-16 md:py-24">
          <div className="grid lg:grid-cols-[1fr_360px] gap-12 lg:gap-16 items-start">

            {/* Left: Content Column */}
            <div>
              {/* Introduction */}
              <section className="mb-14">
                <h2 className="font-playfair text-3xl font-bold text-foreground mb-5">
                  About This Treatment
                </h2>
                <p className="font-poppins text-muted-foreground leading-relaxed text-lg">
                  {service.introduction}
                </p>
              </section>

              {/* Procedure Steps */}
              <section className="mb-14">
                <h2 className="font-playfair text-3xl font-bold text-foreground mb-8">
                  Treatment Procedure
                </h2>
                <div className="relative pl-6 border-l-2 border-primary/20 flex flex-col gap-8">
                  {service.steps.map((step, idx) => (
                    <div key={idx} className="relative">
                      {/* Dot */}
                      <span className="absolute -left-[29px] top-1 w-7 h-7 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold font-poppins shadow">
                        {idx + 1}
                      </span>
                      <h3 className="font-poppins font-semibold text-foreground text-base mb-1">
                        {step.title}
                      </h3>
                      <p className="font-poppins text-muted-foreground text-sm leading-relaxed">
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Benefits */}
              <section className="mb-14">
                <h2 className="font-playfair text-3xl font-bold text-foreground mb-6">
                  Key Benefits
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-center gap-3 font-poppins text-foreground">
                      <CheckCircle2 size={20} className="text-primary shrink-0" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* FAQ */}
              <section>
                <h2 className="font-playfair text-3xl font-bold text-foreground mb-8">
                  Frequently Asked Questions
                </h2>
                <div className="flex flex-col gap-5">
                  {service.faqs.map((faq, idx) => (
                    <div key={idx} className="bg-background rounded-xl p-6 border border-black/[0.06]">
                      <h3 className="font-poppins font-semibold text-foreground mb-2">
                        {faq.q}
                      </h3>
                      <p className="font-poppins text-muted-foreground text-sm leading-relaxed">
                        {faq.a}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Right: Sticky Sidebar */}
            <div className="lg:sticky lg:top-28 flex flex-col gap-6">

              {/* Quick Info Card */}
              <div className="bg-background rounded-2xl p-7 border border-black/[0.06] shadow-sm">
                <h3 className="font-playfair text-xl font-bold text-foreground mb-5">
                  Quick Overview
                </h3>
                <div className="flex flex-col gap-5">
                  <div className="flex items-start gap-3">
                    <Clock size={20} className="text-primary shrink-0 mt-0.5" />
                    <div>
                      <p className="font-poppins font-semibold text-foreground text-sm">Treatment Time</p>
                      <p className="font-poppins text-muted-foreground text-sm">{service.treatmentTime}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <User size={20} className="text-primary shrink-0 mt-0.5" />
                    <div>
                      <p className="font-poppins font-semibold text-foreground text-sm">Ideal For</p>
                      <p className="font-poppins text-muted-foreground text-sm">{service.idealFor}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA Card */}
              <div className="bg-primary rounded-2xl p-7 text-white text-center">
                <h3 className="font-playfair text-2xl font-bold mb-3">
                  Ready to get started?
                </h3>
                <p className="font-poppins text-white/80 text-sm mb-6 leading-relaxed">
                  Book a free consultation with Dr. Rajal Raol and take the first step towards your perfect smile.
                </p>
                <Link
                  href="/#appointment"
                  className="block w-full py-3.5 rounded-full bg-accent text-white font-poppins font-semibold transition-all duration-300 hover:bg-white hover:text-primary mb-3"
                >
                  Book Appointment
                </Link>
                <a
                  href="tel:+910000000000"
                  className="block w-full py-3.5 rounded-full border-2 border-white/40 text-white font-poppins font-semibold transition-all duration-300 hover:border-white hover:bg-white/10 mb-3"
                >
                  📞 Call Clinic
                </a>
                <a
                  href="https://wa.me/910000000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full py-3.5 rounded-full bg-[#25D366] text-white font-poppins font-semibold transition-all duration-300 hover:opacity-90"
                >
                  💬 WhatsApp Us
                </a>
              </div>

              {/* Other Services */}
              <div className="bg-background rounded-2xl p-7 border border-black/[0.06] shadow-sm">
                <h3 className="font-playfair text-lg font-bold text-foreground mb-4">
                  Other Services
                </h3>
                <ul className="flex flex-col gap-2">
                  {servicesData
                    .filter((s) => s.slug !== service.slug)
                    .slice(0, 5)
                    .map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/services/${s.slug}`}
                          className="font-poppins text-sm text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1"
                        >
                          <ChevronRight size={14} className="text-accent" />
                          {s.title}
                        </Link>
                      </li>
                    ))}
                </ul>
                <Link
                  href="/services"
                  className="mt-4 inline-block font-poppins text-sm font-semibold text-accent hover:text-primary transition-colors"
                >
                  View All Services →
                </Link>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ── Bottom CTA Strip ─────────────────────────────────── */}
      <section className="bg-secondary py-14 text-center">
        <div className="container mx-auto px-4">
          <p className="font-playfair text-2xl md:text-3xl font-bold text-foreground mb-3">
            Have questions about {service.title}?
          </p>
          <p className="font-poppins text-muted-foreground mb-7 max-w-lg mx-auto">
            Our team is ready to answer all your dental questions and help you find the right treatment.
          </p>
          <Link
            href="/#appointment"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-white font-semibold font-poppins transition-all duration-300 hover:bg-primary/90 hover:-translate-y-1 shadow-lg"
          >
            Book a Free Consultation →
          </Link>
        </div>
      </section>

      <Footer />
      <FloatingButtons />
    </>
  );
}
