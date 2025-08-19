import React from 'react';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import Card from '../components/Card';
import { servicesData, testimonialsData } from '../utils/constants';
import { Coffee, Droplets, Heart, Bean, Croissant, Laptop } from 'lucide-react';

const iconMap = {
  Coffee: Coffee,
  Droplets: Droplets,
  Heart: Heart,
  Bean: Bean,
  Croissant: Croissant,
  Laptop: Laptop,
};

const Home = () => {
  const sentence = "Kopi Nusantara: Aroma Kualitas, Suasana Hati".split(" ");

  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-white overflow-hidden">
        <div className="absolute inset-0 bg-hero-gradient opacity-90 z-0"></div>
        <div className="absolute inset-0 bg-[url('/images/coffee-beans.svg')] bg-cover bg-center opacity-10 z-0"></div> {/* Subtle background pattern */}
        <div className="relative z-10 text-center px-4">
          <motion.h1
            className="text-4xl md:text-6xl lg:text-7xl font-bold font-serif mb-6 leading-tight"
            initial="hidden"
            animate="visible"
            variants={{
              visible: { transition: { staggerChildren: 0.1 } },
            }}
          >
            {sentence.map((word, i) => (
              <motion.span
                key={i}
                className="inline-block mr-2"
                variants={{
                  hidden: { opacity: 0, y: 50 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
                }}
              >
                {word}
              </motion.span>
            ))}
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl max-w-3xl mx-auto mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.8 }}
          >
            Nikmati pengalaman kopi artisan terbaik dengan biji lokal pilihan dan suasana cozy yang membuat Anda betah.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2, duration: 0.8 }}
          >
            <Button to="/services" variant="secondary" size="lg">
              Jelajahi Menu Kami
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-16 md:py-24 container mx-auto px-4">
        <motion.h2
          className="text-3xl md:text-4xl font-bold font-serif text-center mb-12 text-text"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          Layanan Unggulan Kami
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.slice(0, 3).map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <Card key={index} className="text-center">
                {Icon && <Icon size={48} className="text-primary mx-auto mb-4" />}
                <h3 className="text-xl font-semibold font-serif mb-2 text-text">{service.title}</h3>
                <p className="text-lightText">{service.description}</p>
              </Card>
            );
          })}
        </div>
        <div className="text-center mt-12">
          <Button to="/services" variant="outline">
            Lihat Semua Layanan
          </Button>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-primary py-16 md:py-24 text-white">
        <div className="container mx-auto px-4">
          <motion.h2
            className="text-3xl md:text-4xl font-bold font-serif text-center mb-12"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            Apa Kata Pelanggan Kami
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonialsData.map((testimonial, index) => (
              <Card key={index} className="bg-white bg-opacity-10 text-white p-6 rounded-lg shadow-lg">
                <p className="text-lg italic mb-4">"{testimonial.quote}"</p>
                <p className="font-semibold">- {testimonial.author}, {testimonial.city}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 text-center bg-background">
        <div className="container mx-auto px-4">
          <motion.h2
            className="text-3xl md:text-4xl font-bold font-serif mb-6 text-text"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            Siap Menikmati Kopi Terbaik?
          </motion.h2>
          <motion.p
            className="text-lg md:text-xl max-w-2xl mx-auto mb-10 text-lightText"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Kunjungi Kopi Nusantara hari ini dan rasakan sendiri perbedaan kualitas dan kenyamanan.
          </motion.p>
          <Button to="/contact" variant="primary" size="lg">
            Kunjungi Kami
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;