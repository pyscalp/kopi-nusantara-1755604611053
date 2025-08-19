import React from 'react';
import { motion } from 'framer-motion';
import Card from '../components/Card';
import { Coffee, Leaf, Users, Target } from 'lucide-react';

const About = () => {
  return (
    <div className="bg-background py-16 md:py-24">
      <div className="container mx-auto px-4">
        <motion.h1
          className="text-4xl md:text-5xl font-bold font-serif text-center mb-12 text-text"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Tentang Kopi Nusantara
        </motion.h1>

        {/* Company Story */}
        <section className="mb-16">
          <Card className="p-8 md:p-12">
            <motion.h2
              className="text-3xl font-bold font-serif mb-6 text-primary"
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Kisah Kami
            </motion.h2>
            <motion.p
              className="text-lg text-lightText leading-relaxed mb-4"
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Kopi Nusantara lahir dari kecintaan mendalam terhadap kopi dan keinginan untuk merayakan kekayaan biji kopi lokal Indonesia. Didirikan pada tahun 20XX, kami memulai perjalanan dengan visi sederhana: menyajikan kopi berkualitas artisan dalam suasana yang hangat dan ramah. Kami percaya bahwa setiap cangkir kopi adalah sebuah cerita, dan kami berkomitmen untuk menceritakan kisah biji kopi terbaik dari seluruh pelosok negeri.
            </motion.p>
            <motion.p
              className="text-lg text-lightText leading-relaxed"
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              Dari pemilihan biji, proses roasting yang cermat, hingga penyajian oleh barista berpengalaman, setiap langkah kami dedikasikan untuk memastikan pengalaman kopi yang tak terlupakan bagi Anda. Kami bukan hanya kedai kopi, tetapi juga rumah bagi komunitas pecinta kopi, tempat di mana ide-ide bertemu, dan persahabatan terjalin.
            </motion.p>
          </Card>
        </section>

        {/* Our Values */}
        <section className="mb-16">
          <motion.h2
            className="text-3xl font-bold font-serif text-center mb-10 text-text"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            Nilai-Nilai Kami
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center p-6">
              <Coffee size={48} className="text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold font-serif mb-2 text-text">Kualitas Artisan</h3>
              <p className="text-lightText">Kami berkomitmen pada kualitas tertinggi, dari biji hingga cangkir.</p>
            </Card>
            <Card className="text-center p-6">
              <Leaf size={48} className="text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold font-serif mb-2 text-text">Keberlanjutan Lokal</h3>
              <p className="text-lightText">Mendukung petani lokal dan praktik ramah lingkungan.</p>
            </Card>
            <Card className="text-center p-6">
              <Users size={48} className="text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold font-serif mb-2 text-text">Komunitas</h3>
              <p className="text-lightText">Menciptakan ruang yang hangat untuk koneksi dan kebersamaan.</p>
            </Card>
            <Card className="text-center p-6">
              <Target size={48} className="text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold font-serif mb-2 text-text">Inovasi</h3>
              <p className="text-lightText">Terus bereksperimen untuk pengalaman kopi yang lebih baik.</p>
            </Card>
          </div>
        </section>

        {/* Mission Statement */}
        <section>
          <Card className="p-8 md:p-12 bg-primary text-white">
            <motion.h2
              className="text-3xl font-bold font-serif mb-6 text-white"
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Misi Kami
            </motion.h2>
            <motion.p
              className="text-lg leading-relaxed"
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Misi Kopi Nusantara adalah menjadi destinasi utama bagi pecinta kopi yang mencari kualitas, kenyamanan, dan koneksi. Kami berdedikasi untuk menyajikan kopi terbaik dari biji lokal pilihan, menciptakan suasana yang menginspirasi, dan membangun komunitas yang kuat di sekitar budaya kopi Indonesia. Kami berkomitmen untuk inovasi, keberlanjutan, dan pelayanan yang luar biasa, memastikan setiap kunjungan Anda adalah pengalaman yang berkesan.
            </motion.p>
          </Card>
        </section>
      </div>
    </div>
  );
};

export default About;