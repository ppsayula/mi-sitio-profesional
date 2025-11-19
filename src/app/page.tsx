import Image from 'next/image'
import { FaWhatsapp, FaYoutube, FaTiktok, FaFacebook, FaTwitter, FaPinterest, FaLinkedin } from 'react-icons/fa'
import profileData from '@/data/profile.json'

const socialIcons: Record<string, any> = {
  whatsapp: FaWhatsapp,
  youtube: FaYoutube,
  tiktok: FaTiktok,
  facebook: FaFacebook,
  twitter: FaTwitter,
  pinterest: FaPinterest,
  linkedin: FaLinkedin,
}

export default function Home() {
  const { profile, socialLinks, services, projects } = profileData

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative w-full h-[400px] md:h-[500px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-transparent z-10" />
        <Image
          src={profile.hero}
          alt="Hero background"
          fill
          className="object-cover"
          priority
          unoptimized
        />
        <div className="absolute inset-0 flex items-center justify-center z-20">
          <div className="text-white text-4xl md:text-6xl font-bold opacity-90 drop-shadow-2xl">
            DECISIÓ
          </div>
        </div>
      </section>

      {/* Profile Section */}
      <section className="container mx-auto px-4 -mt-32 relative z-20">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl p-8 md:p-12">
          {/* Profile Photo */}
          <div className="flex justify-center mb-6">
            <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-white shadow-xl">
              <Image
                src={profile.photo}
                alt={profile.name}
                fill
                className="object-cover"
                unoptimized
              />
            </div>
          </div>

          {/* Name & Title */}
          <div className="text-center mb-6">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              {profile.name}
            </h1>
            <p className="text-gray-600 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
              {profile.tagline}
            </p>
          </div>

          {/* Social Links - Top Row (WhatsApp, YouTube, TikTok) */}
          <div className="flex justify-center gap-4 mb-4">
            {socialLinks.slice(0, 3).map((social) => {
              const Icon = socialIcons[social.icon]
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-lg flex items-center justify-center text-white transition-transform hover:scale-110 shadow-md"
                  style={{ backgroundColor: social.color }}
                  aria-label={social.name}
                >
                  <Icon className="w-6 h-6" />
                </a>
              )
            })}
          </div>

          {/* Social Links - Bottom Row (Facebook, Twitter, Pinterest, LinkedIn) */}
          <div className="flex justify-center gap-4 pb-6 border-b border-gray-200">
            {socialLinks.slice(3).map((social) => {
              const Icon = socialIcons[social.icon]
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-2xl transition-colors hover:scale-110 transform duration-200"
                  style={{ color: social.color }}
                  aria-label={social.name}
                >
                  <Icon />
                </a>
              )
            })}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto space-y-24">
          {services.map((service, index) => (
            <div key={service.id} className="text-center">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-yellow-400 text-black px-6 py-2 rounded-full font-semibold mb-8 shadow-lg hover:bg-yellow-500 transition-colors">
                <span>{service.badge}</span>
                <span>→</span>
              </div>

              {/* Spacer for content (placeholder for future expansion) */}
              <div className="h-32 flex items-center justify-center text-gray-400">
                {/* Aquí irá contenido específico del servicio */}
              </div>
            </div>
          ))}

          {/* Projects Section */}
          <div className="text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-yellow-400 text-black px-6 py-2 rounded-full font-semibold mb-8 shadow-lg hover:bg-yellow-500 transition-colors">
              <span>{projects.tagline}</span>
              <span>→</span>
            </div>

            {/* Project Featured Image */}
            <div className="max-w-md mx-auto mb-8">
              <div className="relative w-full h-64 rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src={projects.featured.image}
                  alt={projects.featured.title}
                  fill
                  className="object-cover"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end justify-center p-6">
                  <h3 className="text-white text-lg md:text-xl font-semibold text-center">
                    {projects.featured.title}
                  </h3>
                </div>
              </div>
            </div>

            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-yellow-400 text-black px-6 py-2 rounded-full font-semibold mb-6 shadow-lg hover:bg-yellow-500 transition-colors">
              <span>Cumplimiento</span>
              <span>→</span>
            </div>

            {/* Projects Title */}
            <h2 className="text-4xl font-bold text-gray-900 mb-8">
              {projects.title}
            </h2>

            {/* CTA Button */}
            <button className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold px-8 py-3 rounded-full shadow-lg transition-all hover:scale-105 inline-flex items-center gap-2">
              <span>{projects.cta}</span>
              <span>→</span>
            </button>
          </div>
        </div>
      </section>

      {/* Footer Spacer */}
      <div className="h-24"></div>
    </main>
  )
}
