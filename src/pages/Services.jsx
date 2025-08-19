import React from 'react';
import { motion } from 'framer-motion';
import Card from '../components/Card';
import Button from '../components/Button';
import { Coffee, Droplets, Heart, Bean, Croissant, Laptop, Tag, Sparkles, Award } from 'lucide-react';
import { servicesData } from '../utils/constants';

const iconMap = {
  Coffee: Coffee,
  Droplets: Droplets,
  Heart: Heart,
  Bean: Bean,
  Croissant: Croissant,
  Laptop: Laptop,
};

const Services = () => {
  return (
    <div className="bg-background py-16 md:py-24">
      <div className="container mx-auto px-4">
        <motion.h1
          className="text-4xl md:text-5xl font-bold font-serif text-center mb-12 text-text"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Layanan Kami
        </motion.h1>

        {/* Service Cards */}
        <section className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((service, index) => {
              const Icon = iconMap[service.icon];
              return (
                <Card key={index} className="text-center p-6">
                  {Icon && <Icon size={48} className="text-primary mx-auto mb-4" />}
                  <h3 className="text-xl font-semibold font-serif mb-2 text-text">{service.title}</h3>
                  <p className="text-lightText">{service.description}</p>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Pricing Section */}
        <section className="mb-16">
          <motion.h2
            className="text-3xl font-bold font-serif text-center mb-10 text-text"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            Harga Pilihan
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="p-8 text-center border-2 border-primary">
              <h3 className="text-2xl font-bold font-serif mb-4 text-primary">Espresso</h3>
              <p className="text-4xl font-bold text-text mb-6">Rp 25.000</p>
              <ul className="text-lightText text-left space-y-2 mb-8">
                <li className="flex items-center"><Tag size={18} className="mr-2 text-accent" /> Single Origin</li>
                <li className="flex items-center"><Tag size={18} className="mr-2 text-accent" /> Expertly Brewed</li>
                <li className="flex items-center"><Tag size={18} className="mr-2 text-accent" /> Rich Aroma</li>
              </ul>
              <Button variant="primary" to="/contact">Pesan Sekarang</Button>
            </Card>
            <Card className="p-8 text-center bg-primary text-white">
              <h3 className="text-2xl font-bold font-serif mb-4 text-white">Signature Latte</h3>
              <p className="text-4xl font-bold text-white mb-6">Rp 35.000</p>
              <ul className="text-white text-left space-y-2 mb-8">
                <li className="flex items-center"><Tag size={18} className="mr-2 text-accent" /> Custom Art</li>
                <li className="flex items-center"><Tag size={18} className="mr-2 text-accent" /> Premium Milk</li>
                <li className="flex items-center"><Tag size={18} className="mr-2 text-accent" /> Perfect Balance</li>
              </ul>
              <Button variant="secondary" to="/contact">Pesan Sekarang</Button>
            </Card>
            <Card className="p-8 text-center border-2 border-primary">
              <h3 className="text-2xl font-bold font-serif mb-4 text-primary">Manual Brew</h3>
              <p className="text-4xl font-bold text-text mb-6">Rp 40.000</p>
              <ul className="text-lightText text-left space-y-2 mb-8">
                <li className="flex items-center"><Tag size={18} className="mr-2 text-accent" /> Diverse Methods</li>
                <li className="flex items-center"><Tag size={18} className="mr-2 text-accent" /> Unique Flavors</li>
                <li className="flex items-center"><Tag size={18} className="mr-2 text-accent" /> Barista Consultation</li>
              </ul>
              <Button variant="primary" to="/contact">Pesan Sekarang</Button>
            </Card>
          </div>
        </section>

        {/* Features Section */}
        <section>
          <motion.h2
            className="text-3xl font-bold font-serif text-center mb-10 text-text"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            Mengapa Memilih Kami?
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-6 text-center">
              <Sparkles size={48} className="text-secondary mx-auto mb-4" />
              <h3 className="text-xl font-semibold font-serif mb-2 text-text">Biji Kopi Pilihan</h3>
              <p className="text-lightText">Hanya menggunakan biji kopi lokal terbaik dari petani terpercaya.</p>
            </Card>
            <Card className="p-6 text-center">
              <Award size={48} className="text-secondary mx-auto mb-4" />
              <h3 className="text-xl font-semibold font-serif mb-2 text-text">Barista Berpengalaman</h3>
              <p className="text-lightText">Disiapkan oleh barista profesional dengan passion tinggi.</p>
            </Card>
            <Card className="p-6 text-center">
              <Laptop size={48} className="text-secondary mx-auto mb-4" />
              <h3 className="text-xl font-semibold font-serif mb-2 text-text">Suasana Nyaman</h3>
              <p className="text-lightText">Tempat ideal untuk bekerja, bersantai, atau berkumpul.</p>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Services;