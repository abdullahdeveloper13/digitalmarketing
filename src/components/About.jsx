import { useState } from 'react';
import { FaLinkedinIn, FaTwitter, FaGithub } from 'react-icons/fa';

const About = () => {
  const [activeTab, setActiveTab] = useState('mission');

  const tabs = [
    { id: 'mission', label: 'Our Mission' },
    { id: 'vision', label: 'Our Vision' },
    { id: 'values', label: 'Our Values' },
    { id: 'team', label: 'Our Team' }
  ];

  const teamMembers = [
    {
      name: 'Elena Fischer',
      role: 'CEO & Founder',
      image: '/team-elena.jpg',
      bio: '10+ years in digital marketing and business strategy',
      social: { linkedin: '#', twitter: '#' }
    },
    {
      name: 'Mateo Rossi',
      role: 'Creative Director',
      image: '/team-mateo.jpg',
      bio: 'Award-winning designer with expertise in brand identity',
      social: { linkedin: '#', twitter: '#' }
    },
    {
      name: 'Jin Park',
      role: 'Lead Developer',
      image: '/team-jin.jpg',
      bio: 'Full-stack developer passionate about innovative solutions',
      social: { linkedin: '#', github: '#' }
    },
    {
      name: 'Zara Ahmed',
      role: 'SEO Specialist',
      image: '/team-zara.jpg',
      bio: 'SEO expert with proven track record of improving rankings',
      social: { linkedin: '#', twitter: '#' }
    }
  ];

  const values = [
    {
      title: 'Innovation',
      description: 'We constantly push boundaries to deliver cutting-edge solutions',
      icon: '🚀'
    },
    {
      title: 'Excellence',
      description: 'We strive for perfection in every project we undertake',
      icon: '⭐'
    },
    {
      title: 'Collaboration',
      description: 'We believe in the power of teamwork and client partnership',
      icon: '🤝'
    },
    {
      title: 'Integrity',
      description: 'We maintain the highest ethical standards in all our dealings',
      icon: '🛡️'
    }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'mission':
        return (
          <div className="space-y-6 transition-opacity duration-500 opacity-100 animate-fade-in">
            <h3 className="text-3xl font-bold text-white mb-4 text-center">Our Mission</h3>
            <p className="text-white/80 text-lg leading-relaxed text-center">
              To empower businesses with innovative digital solutions that drive growth, 
              enhance user experiences, and create lasting impact in the digital landscape.
            </p>
          </div>
        );
      case 'vision':
        return (
          <div className="space-y-6 transition-opacity duration-500 opacity-100 animate-fade-in">
            <h3 className="text-3xl font-bold text-white mb-4 text-center">Our Vision</h3>
            <p className="text-white/80 text-lg leading-relaxed text-center">
              To be the leading digital agency that transforms businesses through 
              innovative technology and creative excellence, setting new standards in the industry.
            </p>
          </div>
        );
      case 'values':
        return (
          <div className="space-y-6 transition-opacity duration-500 opacity-100 animate-fade-in">
            <h3 className="text-3xl font-bold text-white mb-4">Our Values</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {values.map((value, index) => (
                <div key={index} className="glass-effect rounded-xl p-6 hover:bg-white/20 transition-all duration-300">
                  <div className="text-4xl mb-4">{value.icon}</div>
                  <h4 className="text-xl font-semibold text-white mb-2">{value.title}</h4>
                  <p className="text-white/70">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        );
      case 'team':
        return (
          <div className="space-y-6 transition-opacity duration-500 opacity-100 animate-fade-in">
            <h3 className="text-3xl font-bold text-white mb-4">Meet Our Team</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {teamMembers.map((member, index) => (
                <div key={index} className="glass-effect rounded-xl p-6 text-center hover:bg-white/20 transition-all duration-300">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full overflow-hidden">
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h4 className="text-lg font-semibold text-white mb-1">{member.name}</h4>
                  <p className="text-primary-400 text-sm mb-2">{member.role}</p>
                  <p className="text-white/70 text-xs mb-4">{member.bio}</p>
                  <div className="flex justify-center space-x-3">
                    {Object.entries(member.social).map(([platform, url]) => {
                      let IconComponent;
                      if (platform === 'linkedin') IconComponent = FaLinkedinIn;
                      else if (platform === 'twitter') IconComponent = FaTwitter;
                      else if (platform === 'github') IconComponent = FaGithub;
                      else return null;
                      return (
                        <a
                          key={platform}
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center text-white/60 hover:text-white hover:bg-white/20 transition-all duration-300"
                        >
                          <IconComponent className="text-lg" />
                        </a>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section id="about" className="section-padding relative">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
            About <span className="gradient-text">DigitalCraft</span>
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            We are a passionate team of digital experts dedicated to transforming businesses 
            through innovative technology and creative excellence.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-lg'
                  : 'glass-effect text-white/70 hover:text-white hover:bg-white/20'
              }`}
            >
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="animate-fade-in">
          {renderContent()}
        </div>
      </div>
    </section>
  );
};

export default About; 