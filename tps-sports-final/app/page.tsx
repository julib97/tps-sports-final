'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { LogoBrand } from './components/LogoBrand'

// Componentes
const Navigation = () => (
  <motion.nav
    initial={{ opacity: 0, y: -20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.3, duration: 0.6 }}
    className="fixed top-0 left-0 right-0 z-50 bg-tps-black/80 backdrop-blur-md border-b border-tps-dark"
  >
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
      <div className="flex justify-between items-center">
        <div>
          <LogoBrand variant="full" size="md" animated={true} />
        </div>
        <div className="hidden md:flex gap-8">
          {['Filosofía', 'Tecnología', 'Colección', 'FAQ'].map((item) => (
            <motion.button
              key={item}
              whileHover={{ color: '#8A8A8A' }}
              className="text-sm font-medium text-tps-white hover:text-tps-gray transition-colors"
            >
              {item}
            </motion.button>
          ))}
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-tps-white text-tps-black px-6 py-2 rounded font-semibold text-sm"
        >
          Explorar
        </motion.button>
      </div>
    </div>
  </motion.nav>
)

// Hero Section
const HeroSection = () => (
  <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
    {/* Fondo con gradiente sutil */}
    <div className="absolute inset-0 bg-gradient-to-br from-tps-black via-tps-dark to-tps-black opacity-40" />
    
    {/* Imagen de fondo con parallax */}
    <motion.div
      initial={{ scale: 1.1 }}
      animate={{ scale: 1 }}
      transition={{ duration: 1.2 }}
      className="absolute inset-0"
    >
      <Image
        src="/images/lifestyle-1.jpg"
        alt="Mountain landscape"
        fill
        className="object-cover opacity-50"
        priority
      />
    </motion.div>

    {/* Contenido */}
    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
      >
        <h1 className="text-6xl md:text-7xl lg:text-8xl font-black leading-tight mb-6">
          Salí del Agua
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-tps-white to-tps-gray">
            no del Calor
          </span>
        </h1>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="text-lg md:text-xl text-tps-gray max-w-2xl mx-auto mb-12"
      >
        Prenda técnica engineered para atletas sin compromisos. Rendimiento total en cualquier condición.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="flex flex-col sm:flex-row gap-6 justify-center"
      >
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-tps-white text-tps-black px-8 py-4 rounded font-semibold text-lg"
        >
          Explorar Colección
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05, borderColor: '#8A8A8A' }}
          whileTap={{ scale: 0.95 }}
          className="border-2 border-tps-gray text-tps-white px-8 py-4 rounded font-semibold text-lg hover:border-tps-white transition-colors"
        >
          Descubrir Tecnología
        </motion.button>
      </motion.div>
    </div>

    {/* Scroll indicator */}
    <motion.div
      animate={{ y: [0, 10, 0] }}
      transition={{ duration: 2, repeat: Infinity }}
      className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
    >
      <svg className="w-6 h-6 text-tps-gray" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
      </svg>
    </motion.div>
  </section>
)

// Filosofía Section
const PhilosophySection = () => (
  <section className="relative py-24 md:py-32 bg-tps-black overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8 }}
        className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center"
      >
        <div>
          <p className="text-sm font-semibold text-tps-gray uppercase tracking-widest mb-4">
            Nuestra Filosofía
          </p>
          <h2 className="text-5xl md:text-6xl font-black leading-tight mb-6">
            Una Capa.
            <br />
            Todo el Ritual.
          </h2>
          <p className="text-lg text-tps-gray mb-8 leading-relaxed">
            TPS SPORTS nace de una verdad simple: tu ropa no debería limitarte. Cada prenda está engineered para el atleta que se rehúsa a compromisos, que busca rendimiento sin sacrificios.
          </p>
          <p className="text-lg text-tps-gray mb-8 leading-relaxed">
            Combinamos materiales premium con tecnología de vanguardia. El resultado: prendas que no solo ves, sino que desaparecen en tu cuerpo. Protección inteligente que te permite ser quien sos.
          </p>
          <motion.button
            whileHover={{ x: 10 }}
            className="inline-flex items-center gap-2 font-semibold text-tps-white hover:text-tps-gray transition-colors"
          >
            Leer historia completa →
          </motion.button>
        </div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          transition={{ type: 'spring', stiffness: 300 }}
          className="relative h-96 md:h-full overflow-hidden rounded-lg"
        >
          <Image
            src="/images/lifestyle-2.jpg"
            alt="Person wearing technical apparel"
            fill
            className="object-cover"
          />
        </motion.div>
      </motion.div>
    </div>
  </section>
)

// Product Image Section
const ProductImageSection = () => (
  <section className="relative py-24 md:py-40 bg-tps-dark overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8 }}
        className="relative h-96 md:h-[600px] lg:h-[700px] overflow-hidden rounded-2xl"
      >
        <Image
          src="/images/lifestyle-3.jpg"
          alt="TPS SPORTS Technical Jacket"
          fill
          className="object-cover hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-tps-black via-transparent to-transparent opacity-40" />
      </motion.div>
    </div>
  </section>
)

// Tecnología Section
const TechnologySection = () => {
  const technologies = [
    {
      icon: '🌧️',
      title: 'Weather-Proof',
      description: 'Protección total contra lluvia y humedad. Diseñada para condiciones extremas sin comprometer transpirabilidad.',
    },
    {
      icon: '⚡',
      title: 'Quick-Dry',
      description: 'Secado ultrarrápido. La humedad se disipa instantáneamente para máximo confort durante el movimiento.',
    },
    {
      icon: '❄️',
      title: 'High-Loft Insulation',
      description: 'Aislamiento térmico de alto rendimiento. Retiene calor sin agregar peso que limite tu libertad de movimiento.',
    },
    {
      icon: '🛡️',
      title: 'Durable',
      description: 'Durabilidad extrema. Fabricada para resistir uso intenso día tras día, temporada tras temporada.',
    },
    {
      icon: '💨',
      title: 'Lightweight',
      description: 'Ultraligera sin sacrificar protección. La prenda desaparece para que te sientas libre.',
    },
    {
      icon: '🌪️',
      title: 'Wind Resistant',
      description: 'Resistencia al viento que no interfiere con la transpirabilidad. Protección inteligente.',
    },
  ]

  return (
    <section className="relative py-24 md:py-40 bg-tps-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-sm font-semibold text-tps-gray uppercase tracking-widest mb-4">
            Ingeniería de rendimiento
          </p>
          <h2 className="text-5xl md:text-6xl font-black leading-tight">
            Tecnología <br /> de Vanguardia
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {technologies.map((tech, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -5 }}
              className="bg-tps-dark rounded-xl p-8 border border-tps-dark hover:border-tps-gray transition-colors"
            >
              <div className="text-4xl mb-4">{tech.icon}</div>
              <h3 className="text-xl font-bold mb-3">{tech.title}</h3>
              <p className="text-tps-gray leading-relaxed">{tech.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Materiales Section
const MaterialsSection = () => (
  <section className="relative py-24 md:py-40 bg-tps-dark">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="order-2 md:order-1"
        >
          <div className="relative h-96 md:h-[500px] overflow-hidden rounded-lg">
            <Image
              src="/images/lifestyle-4.jpg"
              alt="Fabric detail"
              fill
              className="object-cover"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="order-1 md:order-2"
        >
          <p className="text-sm font-semibold text-tps-gray uppercase tracking-widest mb-4">
            Composición Premium
          </p>
          <h2 className="text-5xl md:text-6xl font-black leading-tight mb-8">
            Crafted <br /> for <br /> Excellence
          </h2>

          <div className="space-y-6">
            {[
              { label: 'Exterior', value: 'Nylon técnico 97% + Elastano 3%' },
              { label: 'Aislante', value: 'Fibra sintética de alto rendimiento' },
              { label: 'Forro Interior', value: 'Tafetán suave con propiedades térmicas' },
              { label: 'Acabados', value: 'Cerraduras YKK de primera línea' },
            ].map((spec, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="border-b border-tps-gray pb-4"
              >
                <p className="text-xs font-semibold text-tps-gray uppercase mb-2">{spec.label}</p>
                <p className="text-lg text-tps-white">{spec.value}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  </section>
)

// Características Section
const FeaturesSection = () => {
  const features = [
    {
      number: '01',
      title: 'Una Capa, Todo el Ritual',
      description:
        'Funciónale antes del deporte, durante la acción, después de la aventura. Una sola prenda que acompaña tu vida completa sin compromiso.',
    },
    {
      number: '02',
      title: 'Tres Pasos, Cero Frío',
      description:
        'Protección térmica con aislamiento inteligente. Retiene calor sin sacrificar transpirabilidad. Tecnología que responde a tu cuerpo.',
    },
    {
      number: '03',
      title: 'Lo que hace que Funcione',
      description:
        'Materiales premium + tecnología de vanguardia + costura reforzada = durabilidad extrema. Diseñada para atravesar años de uso intenso.',
    },
  ]

  return (
    <section className="relative py-24 md:py-40 bg-tps-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          className="space-y-20"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={`flex flex-col ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              } gap-12 items-center`}
            >
              <div className="flex-1">
                <p className="text-6xl md:text-7xl font-black text-tps-dark mb-6">
                  {feature.number}
                </p>
                <h3 className="text-4xl md:text-5xl font-black mb-6 leading-tight">
                  {feature.title}
                </h3>
                <p className="text-lg text-tps-gray leading-relaxed">{feature.description}</p>
              </div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex-1 relative h-80 md:h-96 overflow-hidden rounded-lg"
              >
                <Image
                  src={
                    index === 0
                      ? '/images/lifestyle-1.jpg'
                      : index === 1
                      ? '/images/lifestyle-2.jpg'
                      : '/images/lifestyle-4.jpg'
                  }
                  alt={feature.title}
                  fill
                  className="object-cover"
                />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// Beneficios Section
const BenefitsSection = () => (
  <section className="relative py-24 md:py-40 bg-tps-dark">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        className="text-center mb-20"
      >
        <p className="text-sm font-semibold text-tps-gray uppercase tracking-widest mb-4">
          Descubre los Beneficios
        </p>
        <h2 className="text-5xl md:text-6xl font-black leading-tight">
          Más que Ropa
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8">
        {[
          {
            title: 'Durabilidad Comprobada',
            desc: 'Prendas que atraviesan temporadas sin comprometer su rendimiento.',
          },
          {
            title: 'Sostenibilidad',
            desc: 'Procesos de manufactura responsables con el medio ambiente.',
          },
          {
            title: 'Garantía de por vida',
            desc: 'Respaldamos cada prenda con nuestra garantía de calidad.',
          },
        ].map((benefit, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            whileHover={{ y: -10 }}
            className="text-center p-8"
          >
            <div className="w-16 h-16 bg-tps-black rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl">✓</span>
            </div>
            <h3 className="text-2xl font-bold mb-4">{benefit.title}</h3>
            <p className="text-tps-gray leading-relaxed">{benefit.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
)

// Lifestyle Section
const LifestyleSection = () => (
  <section className="relative py-24 md:py-40 bg-tps-black overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        className="text-center mb-20"
      >
        <p className="text-sm font-semibold text-tps-gray uppercase tracking-widest mb-4">
          Estilo de vida
        </p>
        <h2 className="text-5xl md:text-6xl font-black leading-tight">
          Para Cada Aventura
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8">
        {[
          {
            image: '/images/lifestyle-1.jpg',
            title: 'Montaña',
          },
          {
            image: '/images/lifestyle-2.jpg',
            title: 'Playa',
          },
          {
            image: '/images/lifestyle-3.jpg',
            title: 'Ciudad',
          },
          {
            image: '/images/lifestyle-4.jpg',
            title: 'Viajes',
          },
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 1.05 }}
            className="relative h-80 md:h-96 overflow-hidden rounded-lg group cursor-pointer"
          >
            <Image
              src={item.image}
              alt={item.title}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-tps-black via-transparent to-transparent opacity-60" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <h3 className="text-2xl md:text-3xl font-black">{item.title}</h3>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
)

// Colores Section
const ColoresSection = () => {
  const colores = [
    { nombre: 'Negro', hex: '#0A0A0A', desc: 'Elegancia pura. El clásico que funciona siempre.' },
    { nombre: 'Celeste', hex: '#87CEEB', desc: 'Libertad. Inspira movimiento y aventura.' },
    { nombre: 'Magenta', hex: '#FF1493', desc: 'Actitud. Para quienes no tienen miedo de destacar.' },
  ]

  return (
    <section className="relative py-24 md:py-40 bg-tps-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-20"
        >
          <p className="text-sm font-semibold text-tps-gray uppercase tracking-widest mb-4">
            Elige tu Estilo
          </p>
          <h2 className="text-5xl md:text-6xl font-black leading-tight">
            Colores para Cada
            <br />
            Personalidad
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {colores.map((color, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="text-center"
            >
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="w-32 h-32 rounded-full mx-auto mb-6 border-4 border-tps-gray cursor-pointer shadow-lg"
                style={{ backgroundColor: color.hex }}
              />
              <h3 className="text-2xl font-bold mb-3">{color.nombre}</h3>
              <p className="text-tps-gray leading-relaxed">{color.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-16 p-8 bg-tps-dark rounded-lg text-center"
        >
          <p className="text-tps-gray mb-3">*Disponibilidad según stock</p>
          <p className="text-sm text-tps-gray">Consulta nuestros colores disponibles en el catálogo</p>
        </motion.div>
      </div>
    </section>
  )
}

// Colección Section
const CollectionSection = () => (
  <section className="relative py-24 md:py-40 bg-tps-dark">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        className="text-center mb-20"
      >
        <p className="text-sm font-semibold text-tps-gray uppercase tracking-widest mb-4">
          Catálogo
        </p>
        <h2 className="text-5xl md:text-6xl font-black leading-tight">
          Nuestra Colección
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8">
        {['Camperones', 'Remeras Técnicas', 'Accesorios'].map((col, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -10 }}
            className="group"
          >
            <div className="relative h-80 overflow-hidden rounded-lg mb-6 bg-tps-black">
              <Image
                src="/images/lifestyle-1.jpg"
                alt={col}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <h3 className="text-2xl font-bold mb-2">{col}</h3>
            <p className="text-tps-gray mb-6">Explorar categoría →</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
)

// FAQ Section
const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      q: '¿Saca el calor o retiene el calor?',
      a: 'Ambos. La tecnología High-Loft Insulation aísla tu calor corporal sin generar sobrecalentamiento. El Quick-Dry evacua la humedad instantáneamente. Es inteligencia térmica.',
    },
    {
      q: '¿Cómo lavo la prenda?',
      a: 'Lava en agua fría, ciclo delicado. Sin blanqueador. Séca al aire libre. El Weather-Proof sigue funcionando indefinidamente. Es una inversión, no una prenda desechable.',
    },
    {
      q: '¿Qué tan resistente es realmente?',
      a: 'Durabilidad extrema. Construida con materiales premium y costura reforzada. Diseñada para atravesar años de uso intenso sin comprometer su rendimiento.',
    },
    {
      q: '¿En qué ambientes la puedo usar?',
      a: 'En todos. Playa, montaña, ciudad, senderismo, viajes, clima frío, amaneceres, atardeceres. La prenda acompaña tu vida completa. Antes, durante y después del deporte.',
    },
    {
      q: '¿Tienen garantía?',
      a: 'Sí. Garantía de por vida contra defectos de manufactura. Respaldamos cada prenda porque confiamos en nuestro proceso.',
    },
    {
      q: '¿Cuál es mi talla?',
      a: 'Tenemos una guía de talles detallada. Si tienes dudas, contacta nuestro equipo. Queremos asegurarnos que te quede perfecta.',
    },
  ]

  return (
    <section className="relative py-24 md:py-40 bg-tps-black">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-20"
        >
          <p className="text-sm font-semibold text-tps-gray uppercase tracking-widest mb-4">
            Preguntas Frecuentes
          </p>
          <h2 className="text-4xl md:text-5xl font-black leading-tight">FAQ</h2>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="border border-tps-dark rounded-lg overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 flex justify-between items-center hover:bg-tps-dark transition-colors text-left"
              >
                <span className="font-semibold text-lg">{faq.q}</span>
                <motion.svg
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  className="w-5 h-5 text-tps-gray flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 14l-7 7m0 0l-7-7m7 7V3"
                  />
                </motion.svg>
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="px-6 pb-4 bg-tps-dark"
                  >
                    <p className="text-tps-gray leading-relaxed">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Final CTA Section
const CTASection = () => (
  <section className="relative py-24 md:py-40 bg-tps-dark overflow-hidden">
    <div className="absolute inset-0 opacity-5">
      <svg className="w-full h-full" viewBox="0 0 1200 600">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="1200" height="600" fill="url(#grid)" />
      </svg>
    </div>

    <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-5xl md:text-6xl font-black leading-tight mb-6">
          ¿Querés ser de los
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-tps-white to-tps-gray">
            Primeros?
          </span>
        </h2>
        <p className="text-lg md:text-xl text-tps-gray mb-12 max-w-2xl mx-auto">
          Esto no es solo ropa. Es identidad. Es el símbolo de quienes se rehúsan a compromisos. Únete a la tribu TPS SPORTS.
        </p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-tps-white text-tps-black px-12 py-4 rounded font-semibold text-lg inline-block"
        >
          Obtén tu Camperón
        </motion.button>
      </motion.div>
    </div>
  </section>
)

// Footer
const Footer = () => (
  <motion.footer
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
    className="bg-tps-black border-t border-tps-dark py-12 md:py-16"
  >
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-4 gap-12 mb-12">
        <div>
          <LogoBrand variant="full" size="sm" />
          <p className="text-tps-gray text-sm leading-relaxed mt-4">
            Engineered for movement. Designed for athletes.
          </p>
        </div>

        {[
          {
            title: 'Colecciones',
            links: ['Camperones', 'Remeras', 'Accesorios'],
          },
          {
            title: 'Ayuda',
            links: ['Contacto', 'Envíos', 'Devoluciones'],
          },
          {
            title: 'Legales',
            links: ['Privacidad', 'Términos', 'Cookies'],
          },
        ].map((section, i) => (
          <div key={i}>
            <h4 className="font-semibold mb-4">{section.title}</h4>
            <ul className="space-y-2">
              {section.links.map((link) => (
                <li key={link}>
                  <a href="#" className="text-tps-gray hover:text-tps-white transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-tps-dark pt-8 flex flex-col md:flex-row justify-between items-center">
        <p className="text-tps-gray text-sm mb-4 md:mb-0">© 2024 TPS SPORTS. All rights reserved.</p>
        <div className="flex gap-6">
          {['Instagram', 'Twitter', 'YouTube'].map((social) => (
            <a
              key={social}
              href="#"
              className="text-tps-gray hover:text-tps-white transition-colors text-sm"
            >
              {social}
            </a>
          ))}
        </div>
      </div>
    </div>
  </motion.footer>
)

// Main Page Component
export default function Home() {
  useEffect(() => {
    // Desactivar scroll behavior en reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!prefersReducedMotion) {
      document.documentElement.style.scrollBehavior = 'smooth'
    }
  }, [])

  return (
    <main className="bg-tps-black">
      <Navigation />
      <HeroSection />
      <PhilosophySection />
      <ProductImageSection />
      <TechnologySection />
      <MaterialsSection />
      <FeaturesSection />
      <BenefitsSection />
      <LifestyleSection />
      <ColoresSection />
      <CollectionSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </main>
  )
}
