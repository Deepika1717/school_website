export default function AboutPage() {
  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="gradient-hero text-white py-24 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-5xl font-black mb-4">About Edvora</h1>
          <p className="text-white/80 text-xl">A legacy of excellence. A vision for the future.</p>
        </div>
      </section>

      {/* History */}
      <section className="section-padding bg-white">
        <div className="container-max grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="badge-blue mb-3">🏛️ Our History</div>
            <h2 className="section-title mb-4">25 Years of Shaping Futures</h2>
            <p className="text-text-light leading-relaxed mb-4">
              Founded in 2000, Edvora began as a small community school with a bold vision — to
              provide world-class education to every child regardless of background. Over two and a
              half decades, we've grown into a landmark institution with over 2,500 students and 120
              educators.
            </p>
            <p className="text-text-light leading-relaxed">
              Our journey has been marked by continuous innovation, from introducing smart classrooms
              in 2010 to launching our full digital school ecosystem platform today.
            </p>
          </div>
          <div className="bg-gradient-to-br from-primary to-secondary rounded-2xl p-10 text-white text-center">
            <div className="text-7xl font-black mb-2">2000</div>
            <div className="text-accent font-semibold">Year Founded</div>
            <div className="grid grid-cols-2 gap-4 mt-8">
              {[['2500+', 'Students'], ['120+', 'Teachers'], ['98%', 'Pass Rate'], ['25+', 'Awards']].map(([v, l]) => (
                <div key={l} className="bg-white/10 rounded-xl p-4">
                  <div className="text-2xl font-bold">{v}</div>
                  <div className="text-sm text-white/70">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding bg-background">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="section-title">Vision & Mission</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="card border-t-4 border-secondary">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-bold text-primary mb-3">Our Vision</h3>
              <p className="text-text-light leading-relaxed">
                To be the leading institution that produces globally competent, morally grounded,
                and creatively empowered individuals who contribute meaningfully to society and
                drive positive change in the world.
              </p>
            </div>
            <div className="card border-t-4 border-accent">
              <div className="text-4xl mb-4">🚀</div>
              <h3 className="text-xl font-bold text-primary mb-3">Our Mission</h3>
              <p className="text-text-light leading-relaxed">
                To provide a stimulating, inclusive, and technology-integrated learning environment
                that nurtures critical thinking, creativity, and character — preparing every student
                for academic excellence and lifelong success.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Principal Message */}
      <section className="section-padding bg-white">
        <div className="container-max max-w-4xl mx-auto">
          <div className="card flex flex-col md:flex-row gap-8 items-center">
            <div className="w-40 h-40 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-6xl flex-shrink-0 shadow-xl">
              👨‍🏫
            </div>
            <div>
              <div className="badge-blue mb-3">Principal's Message</div>
              <h2 className="text-2xl font-bold text-primary mb-3">A Word from Our Principal</h2>
              <p className="text-text-light leading-relaxed mb-4 italic">
                "At Edvora, we believe every child carries within them an extraordinary potential.
                Our role as educators is not merely to impart knowledge, but to ignite curiosity,
                foster resilience, and build integrity. We are proud of the community we've built —
                one that celebrates learning, embraces diversity, and never stops growing."
              </p>
              <div className="font-bold text-primary">Dr. Ramesh Nair</div>
              <div className="text-text-light text-sm">Principal, Edvora School</div>
            </div>
          </div>
        </div>
      </section>

      {/* Infrastructure */}
      <section className="section-padding bg-background">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="section-title">World-Class Infrastructure</h2>
            <p className="section-subtitle">Built to inspire learning at every level</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: '🏫', title: 'Smart Classrooms', desc: '50 fully equipped digital classrooms with interactive boards' },
              { icon: '🔬', title: 'Science Labs', desc: 'Physics, Chemistry & Biology labs with modern equipment' },
              { icon: '💻', title: 'Computer Lab', desc: '120-seat computer lab with high-speed internet' },
              { icon: '📚', title: 'Library', desc: '10,000+ books, journals, and digital resources' },
              { icon: '⚽', title: 'Sports Complex', desc: 'Football, cricket, basketball, and swimming facilities' },
              { icon: '🎭', title: 'Auditorium', desc: '800-seat air-conditioned auditorium for events' },
            ].map((item) => (
              <div key={item.title} className="card hover:shadow-card-hover transition-shadow duration-300">
                <div className="text-4xl mb-3">{item.icon}</div>
                <h3 className="font-bold text-primary mb-1">{item.title}</h3>
                <p className="text-text-light text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
