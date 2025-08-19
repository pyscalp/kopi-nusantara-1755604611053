import React from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter } from 'lucide-react';
import FormInput from '../components/FormInput';
import Button from '../components/Button';
import Card from '../components/Card';
import { socialLinks } from '../utils/constants';

const socialIconMap = {
  Facebook: Facebook,
  Instagram: Instagram,
  Twitter: Twitter,
};

const Contact = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = (data) => {
    console.log(data);
    alert('Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.');
    reset();
  };

  return (
    <div className="bg-background py-16 md:py-24">
      <div className="container mx-auto px-4">
        <motion.h1
          className="text-4xl md:text-5xl font-bold font-serif text-center mb-12 text-text"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Hubungi Kami
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="p-8">
            <motion.h2
              className="text-3xl font-bold font-serif mb-6 text-primary"
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Kirim Pesan
            </motion.h2>
            <form onSubmit={handleSubmit(onSubmit)}>
              <FormInput
                label="Nama Lengkap"
                name="fullName"
                register={register}
                errors={errors}
                placeholder="Nama Anda"
                rules={{ required: 'Nama lengkap wajib diisi' }}
              />
              <FormInput
                label="Email"
                name="email"
                type="email"
                register={register}
                errors={errors}
                placeholder="email@example.com"
                rules={{
                  required: 'Email wajib diisi',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Alamat email tidak valid',
                  },
                }}
              />
              <FormInput
                label="Subjek"
                name="subject"
                register={register}
                errors={errors}
                placeholder="Subjek pesan Anda"
                rules={{ required: 'Subjek wajib diisi' }}
              />
              <FormInput
                label="Pesan Anda"
                name="message"
                type="textarea"
                register={register}
                errors={errors}
                placeholder="Tulis pesan Anda di sini..."
                rules={{ required: 'Pesan wajib diisi' }}
              />
              <Button type="submit" variant="primary" size="md" className="w-full mt-4">
                Kirim Pesan
              </Button>
            </form>
          </Card>

          {/* Contact Info & Map */}
          <div className="flex flex-col space-y-8">
            <Card className="p-8">
              <motion.h2
                className="text-3xl font-bold font-serif mb-6 text-primary"
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Informasi Kontak
              </motion.h2>
              <div className="space-y-4 text-lightText">
                <p className="flex items-center text-lg">
                  <MapPin size={24} className="mr-3 text-secondary" />
                  Jl. Kopi Nikmat No. 123, Jakarta Pusat, Indonesia
                </p>
                <p className="flex items-center text-lg">
                  <Phone size={24} className="mr-3 text-secondary" />
                  (021) 123-4567
                </p>
                <p className="flex items-center text-lg">
                  <Mail size={24} className="mr-3 text-secondary" />
                  info@kopinusantara.com
                </p>
              </div>
              <div className="mt-8">
                <h3 className="text-xl font-semibold font-serif mb-4 text-text">Jam Operasional</h3>
                <ul className="text-lightText space-y-2">
                  <li>Senin - Jumat: 08:00 - 22:00</li>
                  <li>Sabtu - Minggu: 09:00 - 23:00</li>
                </ul>
              </div>
            </Card>

            <Card className="p-8">
              <motion.h2
                className="text-3xl font-bold font-serif mb-6 text-primary"
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Temukan Kami di Peta
              </motion.h2>
              <div className="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center text-lightText text-center overflow-hidden">
                {/* Placeholder for map */}
                <img src="/images/cozy-interior.svg" alt="Map placeholder" className="w-full h-full object-cover opacity-50" />
                <p className="absolute text-lg font-semibold">Lokasi Kopi Nusantara</p>
              </div>
              <div className="mt-6 flex justify-center space-x-6">
                {socialLinks.map((link) => {
                  const Icon = socialIconMap[link.icon];
                  return (
                    <a
                      key={link.name}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:text-secondary transition-colors duration-200"
                      aria-label={link.name}
                    >
                      {Icon && <Icon size={36} />}
                    </a>
                  );
                })}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;