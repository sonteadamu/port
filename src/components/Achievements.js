import React, { useState } from 'react';

const Achievements = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const achievements = [
    {
      id: 1,
      image: '/images/HUMAN RIGHT DEFENDER.png',
      title: 'Human Rights Defender',
      category: 'Advocacy',
      description: 'Trained to promote and defend human rights in the community.',
      date: '2021'
    },
    {
      id: 2,
      image: '/images/innovation hub.png',
      title: 'Innovation Hub Participant',
      category: 'Innovation',
      description: 'Trained with a diverse team to develop creative solutions for real-world challenges.',
      date: '2021'
    },
    {
      id: 3,
      image: '/images/Data analysis course.png',
      title: 'Data Analysis Graduate',
      category: 'Technology',
      description: 'Mastered data analysis tools and techniques.',
      date: '2024'
    },
    {
      id: 4,
      image: '/images/ANTI CORRUPTION.png',
      title: 'Anti-Corruption Advocate',
      category: 'Integrity',
      description: 'Promoted transparency and ethical practices through local initiatives.',
      date: '2025'
    },
    {
      id: 5,
      image: '/images/space science.png',
      title: 'Space Science Enthusiast',
      category: 'Science',
      description: 'Participated in workshops and science fairs focused on space science.',
      date: '2024'
    },
    {
      id: 6,
      image: '/images/YAMG.png',
      title: 'YAMG Member',
      category: 'Youth Leadership',
      description: 'Contributed to youth empowerment and leadership development as a YAMG member.',
      date: '2025'
    },
    {
      id: 7,
      image: '/images/charty club .png',
      title: 'Charity Club Organizer',
      category: 'Charity',
      description: 'Led fundraising and volunteering activities for local causes.',
      date: '2024'
    },
    {
      id: 8,
      image: '/images/ANTI DRUG .png',
      title: 'Anti-Drug Campaigner',
      category: 'Awareness',
      description: 'Organized campaigns to educate youth about substance abuse prevention.',
      date: '2024'
    },
    {
      id: 9,
      image: '/images/AASTU.png',
      title: 'AASTU Representative',
      category: 'Education',
      description: 'Represented AASTU in academic and extracurricular activities.',
      date: '2025'
    },
    {
      id: 10,
      image: '/images/Grade 12.png',
      title: 'Grade 12 Graduate',
      category: 'Academics',
      description: 'Completed Grade 12 with distinction.',
      date: '2021'
    },
    {
      id: 11,
      image: '/images/grade 8.png',
      title: 'Grade 8 Graduate',
      category: 'Academics',
      description: 'Achieved high academic performance in Grade 8.',
      date: '2017'
    }
  ];

  const openModal = (achievement) => {
    setSelectedImage(achievement);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedImage(null);
  };

  return (
    <div>
      <section id="achievements" style={{ padding: '32px 0 64px 0', minHeight: '650px', background: '#0a0835', boxShadow: '0 6px 32px rgba(33,150,243,0.10), 0 1.5px 8px rgba(76,175,80,0.10)' }}>
        <div className="container" style={{ maxWidth: 1200, margin: '0 auto', padding: '0 20px' }}>
          <h2 style={{
            color: '#fff',
            fontSize: '2.5rem',
            fontFamily: "'Playfair Display', serif",
            fontWeight: '700',
            textAlign: 'center',
            marginBottom: '10px',
            letterSpacing: '2px'
          }}>
            Achievements
          </h2>
          <div style={{
            display: 'flex',
            overflowX: 'auto',
            gap: '18px',
            marginTop: '30px',
            paddingBottom: '10px',
            scrollbarWidth: 'thin',
            scrollbarColor: '#4CAF50 #0a0835'
          }}>
            {achievements.map((achievement) => (
              <div
                key={achievement.id}
                className="achievement-card"
                style={{
                  minWidth: 220,
                  maxWidth: 235,
                  flex: '0 0 auto',
                  background: 'rgba(255, 255, 255, 0.05)',
                  backdropFilter: 'blur(10px)',
                  borderRadius: '18px',
                  overflow: 'hidden',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  boxShadow: '0 10px 25px rgba(0, 0, 0, 0.3)',
                  transition: 'all 0.4s ease',
                  cursor: 'pointer'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.4)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.3)';
                }}
                onClick={() => openModal(achievement)}
              >
                {/* Achievement Image */}
                <div className="achievement-image-container" style={{
                  position: 'relative',
                  height: '200px',
                  overflow: 'hidden'
                }}>
                  <img
                    src={achievement.image}
                    alt={achievement.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.4s ease'
                    }}
                    onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'}
                    onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                  />
                  {/* Category Badge */}
                  <div className="category-badge" style={{
                    position: 'absolute',
                    top: '15px',
                    left: '15px',
                    background: 'linear-gradient(135deg, #4CAF50, #2196F3)',
                    color: '#fff',
                    padding: '6px 12px',
                    borderRadius: '15px',
                    fontSize: '0.8rem',
                    fontWeight: '600',
                    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.3)'
                  }}>
                    {achievement.category}
                  </div>
                  {/* Date Badge */}
                  <div className="date-badge" style={{
                    position: 'absolute',
                    top: '15px',
                    right: '15px',
                    background: 'rgba(0, 0, 0, 0.7)',
                    color: '#fff',
                    padding: '4px 10px',
                    borderRadius: '12px',
                    fontSize: '0.7rem',
                    fontWeight: '500'
                  }}>
                    {achievement.date}
                  </div>
                </div>
                {/* Achievement Content */}
                <div className="achievement-content" style={{ padding: '20px' }}>
                  <h3 style={{
                    color: '#fff',
                    fontSize: '1.4rem',
                    marginBottom: '12px',
                    fontFamily: "'Playfair Display', serif",
                    fontWeight: '700'
                  }}>
                    {achievement.title}
                  </h3>
                  <p style={{
                    color: '#ccc',
                    fontSize: '0.9rem',
                    lineHeight: '1.5',
                    marginBottom: '15px'
                  }}>
                    {achievement.description}
                  </p>
                  <div style={{
                    textAlign: 'center',
                    marginTop: '15px',
                    color: '#4CAF50',
                    fontSize: '0.8rem',
                    fontStyle: 'italic'
                  }}>
                    Click to view full size
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Modal and other content remain unchanged */}
      {isModalOpen && selectedImage && (
        <div className="modal" style={{ 
          position: 'fixed',
          zIndex: '9999',
          left: '0',
          top: '0',
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(0, 0, 0, 0.95)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px'
        }}>
          <div className="modal-content" style={{
            position: 'relative',
            maxWidth: '90%',
            maxHeight: '90%',
            borderRadius: '20px',
            overflow: 'hidden',
            boxShadow: '0 25px 50px rgba(0, 0, 0, 0.5)'
          }}>
            <img 
              src={selectedImage.image} 
              alt={selectedImage.title} 
              style={{
                width: '100%',
                height: 'auto',
                display: 'block'
              }}
            />
            {/* Modal Info Overlay */}
            <div style={{
              position: 'absolute',
              bottom: '0',
              left: '0',
              right: '0',
              background: 'linear-gradient(transparent, rgba(0,0,0,0.8))',
              color: '#fff',
              padding: '30px 20px 20px',
              textAlign: 'center'
            }}>
              <h3 style={{ 
                fontSize: '1.8rem', 
                marginBottom: '10px',
                fontFamily: "'Playfair Display', serif",
                fontWeight: '700'
              }}>
                {selectedImage.title}
              </h3>
              <p style={{ fontSize: '1.1rem', marginBottom: '10px', opacity: '0.9' }}>
                {selectedImage.description}
              </p>
              <div style={{ 
                background: 'rgba(76, 175, 80, 0.2)', 
                padding: '8px 16px', 
                borderRadius: '20px',
                display: 'inline-block'
              }}>
                <span style={{ color: '#4CAF50', fontWeight: '600' }}>
                  {selectedImage.impact}
                </span>
              </div>
            </div>
          </div>
          <span className="close" onClick={closeModal} style={{
            position: 'absolute',
            top: '30px',
            right: '40px',
            color: '#fff',
            fontSize: '50px',
            fontWeight: 'bold',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            zIndex: '10000'
          }}
          onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'}
          onMouseOut={(e) => e.target.style.transform = 'scale(1)'}>
            &times;
          </span>
        </div>
      )}
    </div>
  );
};

export default Achievements;

