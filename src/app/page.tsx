import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import DoctorProfile from '@/components/DoctorProfile';
import ClinicTechnology from '@/components/ClinicTechnology';
import SmileGallery from '@/components/SmileGallery';
import PatientReviews from '@/components/PatientReviews';
import ClinicStatistics from '@/components/ClinicStatistics';
import EmergencyCare from '@/components/EmergencyCare';
import Gallery from '@/components/Gallery';
import FAQ from '@/components/FAQ';
import Location from '@/components/Location';
import AppointmentForm from '@/components/AppointmentForm';
import Footer from '@/components/Footer';
import FloatingButtons from '@/components/FloatingButtons';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Services />
      <DoctorProfile />
      <ClinicTechnology />
      <SmileGallery />
      <PatientReviews />
      <ClinicStatistics />
      <EmergencyCare />
      <Gallery />
      <FAQ />
      <Location />
      <AppointmentForm />
      <Footer />
      <FloatingButtons />
    </main>
  );
}
