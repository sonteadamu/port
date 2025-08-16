import React, { useState, useEffect } from 'react';

const Intro = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section id="intro" style={{ 
      backgroundColor: '#0a0835', 
      minHeight: '80vh',
      display: 'flex',
      alignItems: 'center',
      position: 'relative',
      overflow: 'hidden',
      boxShadow: '0 6px 32px rgba(33,150,243,0.10), 0 1.5px 8px rgba(76,175,80,0.10)'
    }}>
      
      {/* Animated Background Elements */}
      <div className="background-patterns" style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 1
      }}>
        {/* Floating geometric shapes */}
        <div style={{
          position: 'absolute',
          top: '20%',
          left: '10%',
          width: '40px',
          height: '40px',
          border: '2px solid rgba(76, 175, 80, 0.1)',
          borderRadius: '50%',
          animation: 'float 6s ease-in-out infinite'
        }}></div>
        <div style={{
          position: 'absolute',
          top: '60%',
          right: '15%',
          width: '30px',
          height: '30px',
          background: 'rgba(33, 150, 243, 0.1)',
          borderRadius: '8px',
          animation: 'float 8s ease-in-out infinite reverse'
        }}></div>
        <div style={{
          position: 'absolute',
          bottom: '30%',
          left: '20%',
          width: '50px',
          height: '50px',
          border: '2px solid rgba(156, 39, 176, 0.1)',
          borderRadius: '50%',
          animation: 'float 7s ease-in-out infinite'
        }}></div>
      </div>

      {/* Main Content Container */}
      <div className="intro-container" style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 30px',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '50px',
        alignItems: 'center',
        position: 'relative',
        zIndex: 2
      }}>
        
        {/* Left Side - Text Content */}
        <div className="intro-text" style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateX(0)' : 'translateX(-50px)',
          transition: 'all 1s ease-out'
        }}>
          {/* ...Greeting badge removed... */}

          {/* Main Heading */}
          <h1 style={{
            fontSize: '3.5rem',
            fontWeight: '900',
            color: '#fff',
            margin: '0 0 2px 0', // further reduced bottom margin
            fontFamily: "'Playfair Display', serif",
            letterSpacing: '2px',
            lineHeight: '1.1'
          }}>
            KALEB
          </h1>
          <h2 style={{
            fontSize: '3rem',
            fontWeight: '700',
            color: '#4CAF50',
            margin: '0',
            fontFamily: "'Playfair Display', serif",
            letterSpacing: '3px',
            paddingLeft: '0',
            textAlign: 'left',
            display: 'block',
            marginLeft: '110px' // adjust as needed to align with 'B' in 'KALEB'
          }}>
            YENEALEM
          </h2>

          {/* Professional Title */}
          <div style={{
            fontSize: '1.2rem',
            color: '#ccc',
            marginBottom: '20px',
            fontWeight: '500',
            textAlign: 'left', // Straighten the welcome text
            transform: 'none' // Remove any skew or rotation if present
          }}>
            <span style={{ color: '#4CAF50', fontWeight: '600' }}>Dual Degree Student</span> in Applied Mathematics & Physics
          </div>

          {/* Key Highlights */}
          <div className="highlights" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '15px',
            marginBottom: '25px'
          }}>
            <div style={{
              background: 'rgba(255, 255, 255, 0.05)',
              padding: '15px',
              borderRadius: '12px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}>🎓</div>
              <div style={{ color: '#fff', fontWeight: '600', marginBottom: '3px', fontSize: '0.9rem' }}>Academic Excellence</div>
              <div style={{ color: '#ccc', fontSize: '0.8rem' }}>Top 5% Performance</div>
            </div>
            
            <div style={{
              background: 'rgba(255, 255, 255, 0.05)',
              padding: '15px',
              borderRadius: '12px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}>👑</div>
              <div style={{ color: '#fff', fontWeight: '600', marginBottom: '3px', fontSize: '0.9rem' }}>Leadership</div>
              <div style={{ color: '#ccc', fontSize: '0.8rem' }}>Campus Initiatives</div>
            </div>
            
            <div style={{
              background: 'rgba(255, 255, 255, 0.05)',
              padding: '15px',
              borderRadius: '12px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}>🤝</div>
              <div style={{ color: '#fff', fontWeight: '600', marginBottom: '3px', fontSize: '0.9rem' }}>Community</div>
              <div style={{ color: '#ccc', fontSize: '0.8rem' }}>Volunteer Service</div>
            </div>
            
            <div style={{
              background: 'rgba(255, 255, 255, 0.05)',
              padding: '15px',
              borderRadius: '12px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}>💡</div>
              <div style={{ color: '#fff', fontWeight: '600', marginBottom: '3px', fontSize: '0.9rem' }}>Innovation</div>
              <div style={{ color: '#ccc', fontSize: '0.8rem' }}>Problem Solving</div>
            </div>
          </div>

          {/* Call-to-Action Buttons */}
          <div className="cta-buttons" style={{
            display: 'none'
          }}>
            {/* Download Resume button removed */}
          </div>
        </div>

        {/* Right Side - Photo Section */}
        <div className="intro-photo" style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateX(0)' : 'translateX(50px)',
          transition: 'all 1s ease-out 0.3s'
        }}>
          <div style={{
            position: 'relative',
            textAlign: 'center'
          }}>
            {/* Main Photo */}
            <div style={{
              position: 'relative',
              display: 'inline-block'
            }}>
              <img 
                src="/images/k image.jpg" 
                alt="Kaleb Yenealem" 
                style={{
                  width: '320px',
                  height: '400px',
                  objectFit: 'cover',
                  borderRadius: '20px',
                  boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4)',
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={(e) => {
                  e.target.style.transform = 'scale(1.02)';
                  e.target.style.boxShadow = '0 25px 50px rgba(0, 0, 0, 0.5)';
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = 'scale(1)';
                  e.target.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.4)';
                }}
              />
              
              {/* Decorative Frame */}
              <div style={{
                position: 'absolute',
                top: '-8px',
                left: '-8px',
                right: '-8px',
                bottom: '-8px',
                border: '2px solid rgba(76, 175, 80, 0.3)',
                borderRadius: '25px',
                zIndex: -1
              }}></div>
            </div>

            {/* Floating Achievement Badges */}
            <div style={{
              position: 'absolute',
              top: '20%',
              right: '-15px',
              background: 'linear-gradient(135deg, #4CAF50, #2196F3)',
              color: '#fff',
              padding: '8px 15px',
              borderRadius: '15px',
              fontSize: '0.8rem',
              fontWeight: '600',
              boxShadow: '0 6px 20px rgba(0, 0, 0, 0.3)',
              animation: 'float 4s ease-in-out infinite'
            }}>
              🎯 Top Student
            </div>
            
            <div style={{
              position: 'absolute',
              bottom: '30%',
              left: '-20px',
              background: 'rgba(156, 39, 176, 0.9)',
              color: '#fff',
              padding: '6px 12px',
              borderRadius: '15px',
              fontSize: '0.8rem',
              fontWeight: '600',
              boxShadow: '0 6px 20px rgba(0, 0, 0, 0.3)',
              animation: 'float 5s ease-in-out infinite reverse'
            }}>
              🏆 Leader
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div style={{
        position: 'absolute',
        bottom: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 2,
        opacity: isVisible ? 1 : 0,
        transition: 'opacity 1s ease-out 1s'
      }}>
        <div style={{
          width: '25px',
          height: '40px',
          border: '2px solid rgba(255, 255, 255, 0.3)',
          borderRadius: '12px',
          position: 'relative'
        }}>
          <div style={{
            width: '3px',
            height: '6px',
            background: '#4CAF50',
            borderRadius: '2px',
            position: 'absolute',
            top: '6px',
            left: '50%',
            transform: 'translateX(-50%)',
            animation: 'scroll 2s infinite'
          }}></div>
        </div>
        <div style={{
          color: '#ccc',
          fontSize: '0.8rem',
          textAlign: 'center',
          marginTop: '8px'
        }}>
          Scroll to explore
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes scroll {
          0% { transform: translateX(-50%) translateY(0px); opacity: 1; }
          100% { transform: translateX(-50%) translateY(20px); opacity: 0; }
        }
      `}</style>
    </section>
  );
};

export default Intro;
