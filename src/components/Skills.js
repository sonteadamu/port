import React from 'react';

const Skills = () => {
  const skills = [
    { name: 'Leadership', percentage: 85, color: '#4CAF50', icon: '👑', description: 'Leading teams and initiatives effectively' },
    { name: 'Communication', percentage: 90, color: '#2196F3', icon: '💬', description: 'Clear and persuasive communication skills' },
    { name: 'Problem Solving', percentage: 80, color: '#FFC107', icon: '🧩', description: 'Analytical thinking and creative solutions' },
    { name: 'Teamwork', percentage: 88, color: '#E91E63', icon: '🤝', description: 'Collaborating and building strong relationships' },
    { name: 'Adaptability', percentage: 82, color: '#9C27B0', icon: '🔄', description: 'Quickly adapting to new situations' },
  { name: 'Mathematics', percentage: 97, color: '#FF5722', icon: '📊', description: 'Advanced mathematical concepts and applications' },
  { name: 'Physics', percentage: 97, color: '#00BCD4', icon: '⚛️', description: 'Understanding complex physical principles' },
    { name: 'Project Management', percentage: 75, color: '#795548', icon: '📋', description: 'Planning and executing projects successfully' }
  ];

  return (
    <section id="skills" style={{ padding: '20px 20px 50px 20px', backgroundColor: '#0a0835', boxShadow: '0 6px 32px rgba(33,150,243,0.10), 0 1.5px 8px rgba(76,175,80,0.10)' }}>
      <div className="skills-container" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Header Section */}
        <div className="skills-header" style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2 style={{ 
            fontFamily: "'Playfair Display', serif", 
            fontSize: '2.8rem', 
            color: '#fff',
            marginBottom: '15px',
            fontWeight: '900',
            letterSpacing: '2px'
          }}>
            My Skills
          </h2>
          <div className="title-underline" style={{
            width: '100px',
            height: '3px',
            background: 'linear-gradient(90deg, #4CAF50, #2196F3)',
            margin: '0 auto',
            borderRadius: '2px'
          }}></div>
          <p style={{ 
            maxWidth: '700px', 
            margin: '15px auto 0', 
            color: '#ccc', 
            fontSize: '1.1rem', 
            lineHeight: '1.5' 
          }}>
            While I am passionate about mathematics and physics, my core strengths lie in leadership, effective communication, 
            problem-solving, and teamwork. I excel at bringing people together, inspiring others, and managing projects efficiently.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="skills-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '20px',
          marginTop: '30px'
        }}>
          {skills.map((skill, index) => (
            <div key={index} className="skill-card" style={{
              background: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(10px)',
              borderRadius: '15px',
              padding: '20px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              boxShadow: '0 8px 25px rgba(0, 0, 0, 0.3)',
              transition: 'all 0.3s ease',
              cursor: 'pointer'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = '0 12px 30px rgba(0, 0, 0, 0.4)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.3)';
            }}>
              
              {/* Skill Header */}
              <div className="skill-header" style={{
                display: 'flex',
                alignItems: 'center',
                marginBottom: '15px'
              }}>
                <span style={{ 
                  fontSize: '2rem', 
                  marginRight: '12px' 
                }}>
                  {skill.icon}
                </span>
                <div>
                  <h3 style={{ 
                    color: '#fff', 
                    fontSize: '1.3rem', 
                    margin: '0 0 3px 0',
                    fontFamily: "'Playfair Display', serif",
                    fontWeight: '700'
                  }}>
                    {skill.name}
                  </h3>
                  <p style={{ 
                    color: '#ccc', 
                    fontSize: '0.8rem', 
                    margin: '0',
                    fontStyle: 'italic'
                  }}>
                    {skill.description}
                  </p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="progress-container" style={{ marginBottom: '12px' }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '6px'
                }}>
                  <span style={{ 
                    color: '#fff', 
                    fontSize: '0.8rem', 
                    fontWeight: '600' 
                  }}>
                    Proficiency
                  </span>
                  <span style={{ 
                    color: skill.color, 
                    fontSize: '1rem', 
                    fontWeight: '700' 
                  }}>
                    {skill.percentage}%
                  </span>
                </div>
                
                <div className="progress-bar" style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '8px',
                  height: '10px',
                  overflow: 'hidden',
                  position: 'relative'
                }}>
                  <div 
                    className="progress-fill" 
                    style={{ 
                      width: `${skill.percentage}%`, 
                      background: `linear-gradient(90deg, ${skill.color}, ${skill.color}dd)`,
                      height: '100%',
                      borderRadius: '8px',
                      transition: 'width 1.5s ease-in-out',
                      position: 'relative'
                    }}
                  >
                    <div style={{
                      position: 'absolute',
                      top: '0',
                      left: '0',
                      right: '0',
                      bottom: '0',
                      background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
                      animation: 'shimmer 2s infinite'
                    }}></div>
                  </div>
                </div>
              </div>

              {/* Skill Level Indicator */}
              <div className="skill-level" style={{
                textAlign: 'center',
                padding: '6px 12px',
                background: `rgba(${skill.color === '#4CAF50' ? '76, 175, 80' : 
                                   skill.color === '#2196F3' ? '33, 150, 243' :
                                   skill.color === '#FFC107' ? '255, 193, 7' :
                                   skill.color === '#E91E63' ? '233, 30, 99' :
                                   skill.color === '#9C27B0' ? '156, 39, 176' :
                                   skill.color === '#FF5722' ? '255, 87, 34' :
                                   skill.color === '#00BCD4' ? '0, 188, 212' : '121, 85, 72'}, 0.1)`,
                borderRadius: '12px',
                border: `1px solid rgba(${skill.color === '#4CAF50' ? '76, 175, 80' : 
                                        skill.color === '#2196F3' ? '33, 150, 243' :
                                        skill.color === '#FFC107' ? '255, 193, 7' :
                                        skill.color === '#E91E63' ? '233, 30, 99' :
                                        skill.color === '#9C27B0' ? '156, 39, 176' :
                                        skill.color === '#FF5722' ? '255, 87, 34' :
                                        skill.color === '#00BCD4' ? '0, 188, 212' : '121, 85, 72'}, 0.3)`
              }}>
                <span style={{ 
                  color: skill.color, 
                  fontSize: '0.8rem', 
                  fontWeight: '600' 
                }}>
                  {skill.percentage >= 90 ? 'Expert' : 
                   skill.percentage >= 80 ? 'Advanced' : 
                   skill.percentage >= 70 ? 'Intermediate' : 'Beginner'}
                </span>
              </div>
            </div>
          ))}
        </div>
</div>
    </section>
  );
  };

export default Skills;
