import React, { useState, useEffect } from 'react';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section id="about" style={{ 
      background: 'linear-gradient(135deg, #0a0835 60%, #1a237e 100%)',
      padding: '12px 8px 24px 8px',
      position: 'relative',
      overflow: 'hidden',
      boxShadow: '0 6px 32px rgba(33,150,243,0.10), 0 1.5px 8px rgba(76,175,80,0.10)'
    }}>
      <div className="about-container" style={{ 
        maxWidth: '1200px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 2
      }}>
        {/* Header Section */}
        <div className="about-header" style={{ 
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '18px',
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.6s ease-out',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', justifyContent: 'center' }}>
            <span style={{
              display: 'inline-block',
              width: '18px',
              height: '18px',
              background: 'linear-gradient(135deg, #4CAF50, #2196F3)',
              borderRadius: '50%',
              marginRight: '6px',
              boxShadow: '0 2px 8px rgba(33,150,243,0.18)'
            }}></span>
            <h1 className="about-title" style={{ 
              fontFamily: "'Playfair Display', serif", 
              fontSize: '2.6rem', 
              color: '#fff', 
              marginBottom: '10px',
              fontWeight: '800',
              letterSpacing: '2px',
              background: 'linear-gradient(135deg, #fff 0%, #4CAF50 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textAlign: 'center',
              lineHeight: 1.1
            }}>
              ~About Me~
            </h1>
          </div>
          <div className="title-underline" style={{
            width: '80px',
            height: '3px',
            background: 'linear-gradient(90deg, #4CAF50, #2196F3)',
            margin: '0 auto',
            borderRadius: '2px',
            boxShadow: 'none'
          }}></div>
        </div>

        {/* Main Content: Two-column layout */}
        <div className="about-content" style={{ 
          maxWidth: '1100px',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'row',
          gap: '32px',
          alignItems: 'center',
        }}>
          {/* Story Content Wide */}
          <div className="intro-card" style={{
            flex: 3,
            background: 'rgba(255, 255, 255, 0.10)',
            borderRadius: '16px',
            padding: '28px 34px',
            border: '1.5px solid #2196F3',
            boxShadow: '0 8px 32px rgba(33,150,243,0.18)',
            position: 'relative',
            overflow: 'hidden',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(15px)',
            transition: 'all 0.6s ease-out 0.1s',
            maxWidth: '100%',
            margin: 0
          }}>
            <h2 style={{ 
              color: '#4CAF50', 
              fontSize: '1.1rem', 
              marginBottom: '10px',
              fontFamily: "'Playfair Display', serif",
              fontWeight: '700',
              letterSpacing: '0.5px',
              textAlign: 'center'
            }}>
              WHO AM I?
            </h2>
            <div className="intro-text" style={{ 
              color: '#fff', 
              fontSize: '1.05rem', 
              lineHeight: '1.7',
              position: 'relative',
              zIndex: 2,
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              textAlign: 'justify'
            }}>
              <div style={{
                position: 'relative',
                padding: '0',
                background: 'none',
                borderRadius: '0',
                border: 'none',
                marginBottom: '6px'
              }}>
                <p style={{ marginBottom: '8px', marginTop: '0' }}>
                  I am an <span style={{ color: '#4CAF50', fontWeight: '700' }}>Applied Mathematician and Physicist</span> pursuing a dual degree at Adama Science and Technology University. My passion lies in combining strong skills in mathematics, physics, and data analysis to tackle real-world challenges through quantitative reasoning and modeling.
                </p>
                <p style={{ marginBottom: '8px' }}>
                  As a <span style={{ color: '#4CAF50', fontWeight: '700' }}>multilingual youth leader</span>, I have held and continue to pursue key positions such as Vice President and Ambassador in student unions and community initiatives. I collaborate with NGOs and government bodies to create ethical, impactful programs that drive positive societal change.
                </p>
                <p style={{ marginBottom: '8px' }}>
                  My expertise in <span style={{ color: '#4CAF50', fontWeight: '700' }}>event management and partnership building</span> has enabled me to empower youth and create meaningful connections across diverse communities. I believe in the power of knowledge, collaboration, and continuous learning to solve complex challenges.
                </p>
                <p style={{ marginBottom: '0' }}>
                  My journey is driven by curiosity, innovation, and the desire to make a meaningful impact through education, leadership, and community service. I am dedicated to using my analytical skills and leadership experience to inspire positive change in society.
                </p>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '16px' }}>
              <a
                href="https://www.canva.com/design/DAGv9sCDN1o/LbglKprCq80CHMq68oL83g/view?utm_content=DAGv9sCDN1o&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h1b3b89ec48"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  background: 'linear-gradient(135deg, #4CAF50, #2196F3)',
                  color: '#fff',
                  padding: '12px 28px',
                  borderRadius: '50px',
                  textDecoration: 'none',
                  fontWeight: '600',
                  fontSize: '1rem',
                  display: 'inline-block',
                  transition: 'all 0.3s ease',
                  border: 'none',
                  cursor: 'pointer',
                  fontFamily: "'Playfair Display', serif",
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onMouseOver={e => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 8px 25px rgba(76, 175, 80, 0.2)';
                }}
                onMouseOut={e => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = 'none';
                }}
              >
                <span style={{ position: 'relative', zIndex: 2 }}>📄 See My Resume</span>
              </a>
            </div>
          </div>
          {/* Single Image Right, vertically offset */}
          <div style={{
            flex: 1,
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gridTemplateRows: '1fr 1fr',
            gap: '38px',
            alignItems: 'center',
            justifyItems: 'center',
            minWidth: '420px',
            height: '100%',
            position: 'relative',
            padding: '18px 0'
          }}>
            <img src="/images/stota.jpg" alt="Stota" style={{ width: '200px', height: '200px', borderRadius: '28px', objectFit: 'cover', boxShadow: '0 4px 24px rgba(33,150,243,0.13)', gridColumn: 1, gridRow: 1, transition: 'transform 0.3s, box-shadow 0.3s', cursor: 'pointer' }} onMouseOver={e => {e.currentTarget.style.transform='scale(1.07)';e.currentTarget.style.boxShadow='0 8px 32px rgba(33,150,243,0.25)';}} onMouseOut={e => {e.currentTarget.style.transform='scale(1)';e.currentTarget.style.boxShadow='0 4px 24px rgba(33,150,243,0.13)';}} />
            <img src="/images/yamg photo.jpg" alt="Yamg" style={{ width: '200px', height: '200px', borderRadius: '28px', objectFit: 'cover', boxShadow: '0 4px 24px rgba(33,150,243,0.13)', gridColumn: 2, gridRow: 1, marginTop: '44px', transition: 'transform 0.3s, box-shadow 0.3s', cursor: 'pointer' }} onMouseOver={e => {e.currentTarget.style.transform='scale(1.07)';e.currentTarget.style.boxShadow='0 8px 32px rgba(33,150,243,0.25)';}} onMouseOut={e => {e.currentTarget.style.transform='scale(1)';e.currentTarget.style.boxShadow='0 4px 24px rgba(33,150,243,0.13)';}} />
            <img src="/images/student union.jpg" alt="Student Union" style={{ width: '200px', height: '200px', borderRadius: '28px', objectFit: 'cover', boxShadow: '0 4px 24px rgba(33,150,243,0.13)', gridColumn: 1, gridRow: 2, marginTop: '44px', transition: 'transform 0.3s, box-shadow 0.3s', cursor: 'pointer' }} onMouseOver={e => {e.currentTarget.style.transform='scale(1.07)';e.currentTarget.style.boxShadow='0 8px 32px rgba(33,150,243,0.25)';}} onMouseOut={e => {e.currentTarget.style.transform='scale(1)';e.currentTarget.style.boxShadow='0 4px 24px rgba(33,150,243,0.13)';}} />
            <img src="/images/together.jpg" alt="Together" style={{ width: '200px', height: '200px', borderRadius: '28px', objectFit: 'cover', boxShadow: '0 4px 24px rgba(33,150,243,0.13)', gridColumn: 2, gridRow: 2, transition: 'transform 0.3s, box-shadow 0.3s', cursor: 'pointer' }} onMouseOver={e => {e.currentTarget.style.transform='scale(1.07)';e.currentTarget.style.boxShadow='0 8px 32px rgba(33,150,243,0.25)';}} onMouseOut={e => {e.currentTarget.style.transform='scale(1)';e.currentTarget.style.boxShadow='0 4px 24px rgba(33,150,243,0.13)';}} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
