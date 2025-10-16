import React, { useState } from 'react';
import './App.css';
import ProductCarousel from './components/ProductCarousel';
import HeroCarousel from './components/HeroCarousel';
import HealthQuiz from './components/HealthQuiz';
import SubscriptionPlan from './components/SubscriptionPlan';

function App() {
  const [quantity, setQuantity] = useState(1);
  const [email, setEmail] = useState('');
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizResult, setQuizResult] = useState(null);
  const [showSubscription, setShowSubscription] = useState(false);

  const handleBuyNow = () => {
    alert('Checkout Page - Payment Form, Shipping Info, Order Review');
  };

  const handleLearnMore = () => {
    alert('Product Details - Ingredients, Dosage Info, FAQ, Scientific Research');
  };

  const handleScienceLearnMore = () => {
    alert('Dedicated Science Page - Detailed Research, Clinical Studies, Molecular Structure');
  };

  const handleSubscribe = () => {
    if (email) {
      alert('Thank you for subscribing! Check your email for confirmation.');
      setEmail('');
    }
  };

  const handleQuizComplete = (recommendation) => {
    setQuizResult(recommendation);
    setShowQuiz(false);
    alert(`Quiz Complete! We recommend: ${recommendation.product} - ${recommendation.reason}. Price: ${recommendation.price}`);
  };

  const handleQuizClose = () => {
    setShowQuiz(false);
  };

  const handleSubscriptionSubscribe = (subscriptionData) => {
    alert(`Subscription Confirmed!\nPlan: ${subscriptionData.plan}\nPrice: $${subscriptionData.price} ${subscriptionData.cycle}\nSavings: ${subscriptionData.savings}%`);
    setShowSubscription(false);
  };

  const handleSubscriptionClose = () => {
    setShowSubscription(false);
  };

  return (
    <div className="App">


      <div 
        className="quiz-floating-btn" 
        onClick={() => setShowQuiz(true)}
        style={{
          position: 'fixed',
          bottom: '30px',
          right: '30px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          border: 'none',
          width: '70px',
          height: '70px',
          borderRadius: '50%',
          cursor: 'pointer',
          zIndex: 1000,
          fontWeight: '600',
          fontSize: '12px',
          boxShadow: '0 6px 20px rgba(102, 126, 234, 0.4)',
          transition: 'all 0.3s ease',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          lineHeight: '1.2'
        }}
        onMouseEnter={(e) => {
          e.target.style.transform = 'translateY(-5px) scale(1.1)';
          e.target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.5)';
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = 'translateY(0) scale(1)';
          e.target.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.4)';
        }}
        title="Take Health Quiz"
      >
        <div style={{fontSize: '20px', marginBottom: '2px'}}>🧠</div>
        <div style={{fontSize: '9px', fontWeight: '600'}}>QUIZ</div>
      </div>

      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="header-content">
            <div className="logo">NAD+ Store</div>
            <nav className="nav">
              <a href="#home">Home</a>
              <a href="#products">Products</a>
              <a href="#science">Science</a>
              <a href="#about">About</a>
              <a href="#cart">Cart (0)</a>
            </nav>
          </div>
        </div>
      </header>

      <div className="container">
        {/* Breadcrumb */}
        <div className="wireframe-box">
          <p>Home &gt; Supplements &gt; NAD+</p>
        </div>

        {/* Hero Section - Full Background Carousel */}
        <HeroCarousel 
          slides={[
            {
              id: 1,
              backgroundImage: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=1920&h=1080&fit=crop&q=80',
              title: 'Pure Ingredients',
              subtitle: 'Premium NAD+ sourced from the finest suppliers worldwide',
              ctaText: 'Take Health Quiz',
              ctaLink: '#quiz',
              overlayPosition: 'center-left',
              textColor: 'white',
              overlayOpacity: 0.4
            },
            {
              id: 2,
              backgroundImage: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1920&h=1080&fit=crop&q=80',
              title: 'Third-Party Tested',
              subtitle: 'Rigorous quality control and independent verification for purity',
              ctaText: 'View Results',
              ctaLink: '#testing',
              overlayPosition: 'center-right',
              textColor: 'white',
              overlayOpacity: 0.3
            },
            {
              id: 3,
              backgroundImage: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1920&h=1080&fit=crop&q=80',
              title: 'Clinically Proven Energy Support',
              subtitle: 'Backed by 20+ clinical studies and scientific research',
              ctaText: 'See Research',
              ctaLink: '#research',
              overlayPosition: 'center',
              textColor: 'white',
              overlayOpacity: 0.35
            },
            {
              id: 4,
              backgroundImage: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1920&h=1080&fit=crop&q=80',
              title: 'Supports Cellular Repair',
              subtitle: 'Promotes healthy aging and cellular regeneration naturally',
              ctaText: 'Shop Now',
              ctaLink: '#shop',
              overlayPosition: 'bottom-left',
              textColor: 'white',
              overlayOpacity: 0.4
            }
          ]}
          autoplay={true}
          autoplayInterval={5000}
          showArrows={true}
          showDots={true}
          height="600px"
        />

        {/* Product Details Section */}
        <div className="wireframe-box">
          <h2>Product Details</h2>
          <div className="hero">
            <div className="hero-content">
              <h1>NAD+</h1>
              <p className="tagline">Your body's natural energy spark</p>
              <ul className="features">
                <li>60 capsules per bottle</li>
                <li>30-day supply</li>
                <li>Third-party tested</li>
              </ul>
              <div className="price">$49.99</div>
              <div>
                <label>Quantity: </label>
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                <span style={{margin: '0 10px'}}>{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>
              <div style={{marginTop: '20px'}}>
                <button className="btn btn-success" onClick={handleBuyNow}>
                  BUY NOW
                </button>
                <button className="btn btn-primary" onClick={() => setShowSubscription(true)}>
                  SUBSCRIBE & SAVE
                </button>
                <button className="btn btn-secondary" onClick={handleLearnMore}>
                  LEARN MORE
                </button>
              </div>
              <div style={{marginTop: '20px', fontSize: '0.9rem', color: '#666'}}>
                ✓ Free shipping on orders $50+<br/>
                ✓ 30-day money-back guarantee
              </div>
            </div>
          </div>
        </div>

        {/* Health Quiz Section */}
        <div className="wireframe-box">
          <h2>Find Your Perfect NAD+ Formula</h2>
          <div style={{textAlign: 'center', padding: '40px 20px'}}>
            <div style={{fontSize: '4rem', marginBottom: '20px'}}>🧠</div>
            <h3 style={{color: '#333', marginBottom: '15px'}}>Take Our Health Assessment Quiz</h3>
            <p style={{color: '#666', marginBottom: '30px', fontSize: '1.1rem'}}>
              Get personalized recommendations based on your health goals, lifestyle, and needs.
            </p>
            <button 
              className="btn btn-primary" 
              onClick={() => setShowQuiz(true)}
              style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                border: 'none',
                padding: '15px 40px',
                borderRadius: '25px',
                fontSize: '1.1rem',
                fontWeight: '600',
                cursor: 'pointer',
                boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.3)';
              }}
            >
              Start Health Quiz
            </button>
            <div style={{marginTop: '20px', fontSize: '0.9rem', color: '#999'}}>
              ⏱️ Takes only 2 minutes • 🎯 Get personalized results
            </div>
          </div>
        </div>

        {/* Key Benefits Section */}
        <div className="wireframe-box">
          <h2>Key Benefits Section</h2>
          <p>Why Choose NAD+?</p>
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="image-placeholder small">[ICON]</div>
              <h3>Boosts Metabolism</h3>
              <p>Increases fat burning efficiency</p>
            </div>
            <div className="benefit-card">
              <div className="image-placeholder small">[ICON]</div>
              <h3>Sharpens Focus</h3>
              <p>Improves mental clarity</p>
            </div>
            <div className="benefit-card">
              <div className="image-placeholder small">[ICON]</div>
              <h3>Enhances Energy</h3>
              <p>Sustains all-day vitality</p>
            </div>
            <div className="benefit-card">
              <div className="image-placeholder small">[ICON]</div>
              <h3>Supports Cellular Repair</h3>
              <p>Promotes healthy aging</p>
            </div>
          </div>
        </div>

        {/* How It Works Section */}
        <div className="wireframe-box">
          <h2>How It Works Section</h2>
          <div className="steps">
            <div className="step">
              <div className="image-placeholder medium">[STEP 1 IMAGE]</div>
              <div className="step-number">1</div>
              <h3>ABSORB</h3>
              <p>NAD+ is quickly absorbed into your system</p>
            </div>
            <div className="step">
              <div className="image-placeholder medium">[STEP 2 IMAGE]</div>
              <div className="step-number">2</div>
              <h3>REPAIR</h3>
              <p>Cellular repair processes are activated</p>
            </div>
            <div className="step">
              <div className="image-placeholder medium">[STEP 3 IMAGE]</div>
              <div className="step-number">3</div>
              <h3>ENERGIZE</h3>
              <p>Experience sustained energy and mental clarity</p>
            </div>
          </div>
        </div>

        {/* Testimonials Section */}
        <div className="wireframe-box">
          <h2>Testimonials Section</h2>
          <p>What Our Customers Say</p>
          <div className="testimonials">
            <div className="testimonial">
              <div className="testimonial-header">
                <div className="user-avatar">[U]</div>
                <div>
                  <div className="rating">⭐⭐⭐⭐⭐</div>
                  <strong>Sarah M.</strong> - Verified Customer
                </div>
              </div>
              <p>"I've been taking NAD+ for 3 months and the difference is incredible. My energy levels are consistent throughout the day, and I feel more focused at work."</p>
            </div>
            <div className="testimonial">
              <div className="testimonial-header">
                <div className="user-avatar">[U]</div>
                <div>
                  <div className="rating">⭐⭐⭐⭐⭐</div>
                  <strong>Mike R.</strong> - Verified Customer
                </div>
              </div>
              <p>"Finally found something that actually works! My metabolism has improved and I feel more alert without the crash."</p>
            </div>
            <div className="testimonial">
              <div className="testimonial-header">
                <div className="user-avatar">[U]</div>
                <div>
                  <div className="rating">⭐⭐⭐⭐⭐</div>
                  <strong>Lisa K.</strong> - Verified Customer
                </div>
              </div>
              <p>"The quality is outstanding. I can feel the difference in my energy and focus within the first week of taking it."</p>
            </div>
          </div>
        </div>

        {/* Science Behind NAD+ Section */}
        <div className="wireframe-box">
          <h2>Science Behind NAD+ Section</h2>
          <div className="science-content">
            <div className="science-image">
              <div className="image-placeholder large">
                [MOLECULE/INFORGRAPHIC PLACEHOLDER]
              </div>
            </div>
            <div className="science-text">
              <h3>What is NAD+?</h3>
              <p>NAD+ (Nicotinamide Adenine Dinucleotide) is a coenzyme found in every cell of your body.</p>
              <h4>Key Benefits:</h4>
              <ul>
                <li>Supports cellular energy production</li>
                <li>Aids in DNA repair processes</li>
                <li>Promotes healthy aging</li>
                <li>Enhances cognitive function</li>
              </ul>
              <button className="btn" onClick={handleScienceLearnMore}>
                LEARN MORE ABOUT THE SCIENCE
              </button>
            </div>
          </div>
        </div>

        {/* Backed by World-Leading Researchers Section */}
        <div className="wireframe-box">
          <h2>Backed by World-Leading Researchers</h2>
          <div className="researchers-intro">
            <p>Our NAD+ formulations are developed and validated by internationally recognized scientists and researchers from top institutions worldwide.</p>
          </div>
          
          <div className="researchers-grid">
            <div className="researcher-card">
              <div className="researcher-image">
                <div className="image-placeholder medium">[DR. IMAGE]</div>
              </div>
              <div className="researcher-info">
                <h3>Dr. David Sinclair</h3>
                <p className="researcher-title">Professor of Genetics, Harvard Medical School</p>
                <p className="researcher-credentials">
                  • Director of Paul F. Glenn Center for Biology of Aging<br/>
                  • Author of "Lifespan: Why We Age and Why We Don't Have To"<br/>
                  • 20+ years researching NAD+ and aging
                </p>
                <div className="researcher-quote">
                  "NAD+ is one of the most important molecules for cellular health and longevity."
                </div>
              </div>
            </div>

            <div className="researcher-card">
              <div className="researcher-image">
                <div className="image-placeholder medium">[DR. IMAGE]</div>
              </div>
              <div className="researcher-info">
                <h3>Dr. Charles Brenner</h3>
                <p className="researcher-title">Professor of Biochemistry, University of Iowa</p>
                <p className="researcher-credentials">
                  • Chief Scientific Advisor, ChromaDex<br/>
                  • Discovered nicotinamide riboside (NR)<br/>
                  • 30+ years in NAD+ metabolism research
                </p>
                <div className="researcher-quote">
                  "NAD+ precursors like NR are essential for maintaining cellular energy and health."
                </div>
              </div>
            </div>

            <div className="researcher-card">
              <div className="researcher-image">
                <div className="image-placeholder medium">[DR. IMAGE]</div>
              </div>
              <div className="researcher-info">
                <h3>Dr. Leonard Guarente</h3>
                <p className="researcher-title">Professor of Biology, MIT</p>
                <p className="researcher-credentials">
                  • Director of Glenn Laboratory for Science of Aging<br/>
                  • Pioneer in sirtuin research<br/>
                  • 25+ years studying longevity mechanisms
                </p>
                <div className="researcher-quote">
                  "Sirtuins and NAD+ are central to the aging process and longevity."
                </div>
              </div>
            </div>

            <div className="researcher-card">
              <div className="researcher-image">
                <div className="image-placeholder medium">[DR. IMAGE]</div>
              </div>
              <div className="researcher-info">
                <h3>Dr. Rhonda Patrick</h3>
                <p className="researcher-title">Founder, FoundMyFitness</p>
                <p className="researcher-credentials">
                  • PhD in Biomedical Science<br/>
                  • Expert in nutritional biochemistry<br/>
                  • Leading voice in health optimization
                </p>
                <div className="researcher-quote">
                  "NAD+ supplementation can significantly impact cellular health and aging."
                </div>
              </div>
            </div>
          </div>

          <div className="research-stats">
            <div className="stat-item">
              <div className="stat-number">50+</div>
              <div className="stat-label">Peer-Reviewed Studies</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">15+</div>
              <div className="stat-label">Years of Research</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">25+</div>
              <div className="stat-label">Leading Institutions</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">1000+</div>
              <div className="stat-label">Research Citations</div>
            </div>
          </div>

          <div className="research-cta">
            <button className="btn btn-primary" onClick={handleScienceLearnMore}>
              View Research Publications
            </button>
          </div>
        </div>

        {/* Comparison Section */}
        <div className="wireframe-box">
          <h2>Comparison Section</h2>
          <p>NAD+ vs Other Brands</p>
          <table className="comparison-table">
            <thead>
              <tr>
                <th>Feature</th>
                <th>NAD+</th>
                <th>Brand A</th>
                <th>Brand B</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Third-party tested</td>
                <td><span className="checkmark">✓</span></td>
                <td><span className="cross">✗</span></td>
                <td><span className="checkmark">✓</span></td>
              </tr>
              <tr>
                <td>High purity (99%+)</td>
                <td><span className="checkmark">✓</span></td>
                <td><span className="checkmark">✓</span></td>
                <td><span className="cross">✗</span></td>
              </tr>
              <tr>
                <td>Made in USA</td>
                <td><span className="checkmark">✓</span></td>
                <td><span className="cross">✗</span></td>
                <td><span className="checkmark">✓</span></td>
              </tr>
              <tr>
                <td>30-day money-back</td>
                <td><span className="checkmark">✓</span></td>
                <td><span className="checkmark">✓</span></td>
                <td><span className="cross">✗</span></td>
              </tr>
              <tr>
                <td>Price per serving</td>
                <td>$1.67</td>
                <td>$2.50</td>
                <td>$1.25</td>
              </tr>
            </tbody>
          </table>
          <div style={{textAlign: 'center', marginTop: '20px'}}>
            <button className="btn btn-success" onClick={handleBuyNow}>
              BUY NOW - $49.99
            </button>
            <button className="btn btn-primary" onClick={() => setShowSubscription(true)} style={{marginLeft: '10px'}}>
              SUBSCRIBE & SAVE UP TO 30%
            </button>
          </div>
        </div>

        {/* Subscription Benefits Section */}
        <div className="wireframe-box">
          <h2>Why Choose Subscription?</h2>
          <div style={{textAlign: 'center', padding: '40px 20px'}}>
            <div style={{fontSize: '4rem', marginBottom: '20px'}}>💳</div>
            <h3 style={{color: '#333', marginBottom: '15px'}}>Save More with Subscription Plans</h3>
            <p style={{color: '#666', marginBottom: '30px', fontSize: '1.1rem'}}>
              Get up to 30% savings, free shipping, and exclusive benefits with our flexible subscription options.
            </p>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px', marginBottom: '40px'}}>
              <div style={{padding: '20px', background: '#f8f9fa', borderRadius: '15px'}}>
                <div style={{fontSize: '2.5rem', marginBottom: '10px'}}>💰</div>
                <h4 style={{color: '#333', marginBottom: '10px'}}>Save Up to 30%</h4>
                <p style={{color: '#666', fontSize: '0.9rem'}}>Significant savings compared to one-time purchases</p>
              </div>
              <div style={{padding: '20px', background: '#f8f9fa', borderRadius: '15px'}}>
                <div style={{fontSize: '2.5rem', marginBottom: '10px'}}>🚚</div>
                <h4 style={{color: '#333', marginBottom: '10px'}}>Free Shipping</h4>
                <p style={{color: '#666', fontSize: '0.9rem'}}>Free shipping on all subscription orders</p>
              </div>
              <div style={{padding: '20px', background: '#f8f9fa', borderRadius: '15px'}}>
                <div style={{fontSize: '2.5rem', marginBottom: '10px'}}>🔄</div>
                <h4 style={{color: '#333', marginBottom: '10px'}}>Flexible & Convenient</h4>
                <p style={{color: '#666', fontSize: '0.9rem'}}>Skip, pause, or cancel anytime with no penalties</p>
              </div>
              <div style={{padding: '20px', background: '#f8f9fa', borderRadius: '15px'}}>
                <div style={{fontSize: '2.5rem', marginBottom: '10px'}}>🎁</div>
                <h4 style={{color: '#333', marginBottom: '10px'}}>Exclusive Perks</h4>
                <p style={{color: '#666', fontSize: '0.9rem'}}>Access to exclusive content and early releases</p>
              </div>
            </div>
            <button 
              className="btn btn-primary" 
              onClick={() => setShowSubscription(true)}
              style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                border: 'none',
                padding: '15px 40px',
                borderRadius: '25px',
                fontSize: '1.1rem',
                fontWeight: '600',
                cursor: 'pointer',
                boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.3)';
              }}
            >
              View Subscription Plans
            </button>
          </div>
        </div>

        {/* Call-to-Action Section */}
        <div className="wireframe-box">
          <h2>Call-to-Action Section</h2>
          <div style={{textAlign: 'center'}}>
            <h3>Ready to Experience the NAD+ Difference?</h3>
            <button className="btn btn-success" onClick={handleBuyNow} style={{margin: '20px'}}>
              BUY NOW - $49.99
            </button>
            <button className="btn btn-primary" onClick={() => setShowSubscription(true)} style={{margin: '20px'}}>
              SUBSCRIBE & SAVE UP TO 30%
            </button>
            <div style={{marginTop: '30px'}}>
              <p>Stay updated with the latest research and exclusive offers:</p>
              <div style={{marginTop: '15px'}}>
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{padding: '10px', marginRight: '10px', width: '250px'}}
                />
                <button className="btn" onClick={handleSubscribe}>
                  SUBSCRIBE
                </button>
              </div>
              <p style={{fontSize: '0.8rem', marginTop: '10px', color: '#666'}}>
                By subscribing, you agree to our Privacy Policy
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>Company</h3>
              <a href="#about">About Us</a>
              <a href="#story">Our Story</a>
              <a href="#quality">Quality Promise</a>
              <a href="#careers">Careers</a>
            </div>
            <div className="footer-section">
              <h3>Customer Care</h3>
              <a href="#contact">Contact Us</a>
              <a href="#shipping">Shipping Info</a>
              <a href="#returns">Returns</a>
              <a href="#faq">FAQ</a>
            </div>
            <div className="footer-section">
              <h3>Legal</h3>
              <a href="#terms">Terms of Service</a>
              <a href="#privacy">Privacy Policy</a>
              <a href="#accessibility">Accessibility</a>
              <a href="#cookies">Cookie Policy</a>
            </div>
            <div className="footer-section">
              <h3>Connect</h3>
              <a href="#facebook">Facebook</a>
              <a href="#instagram">Instagram</a>
              <a href="#twitter">Twitter</a>
              <a href="#youtube">YouTube</a>
            </div>
          </div>
          <div style={{textAlign: 'center', marginTop: '30px', paddingTop: '20px', borderTop: '1px solid #555'}}>
            <p>© 2024 NAD+ Supplement Co. All rights reserved.</p>
          </div>
        </div>
      </footer>


      {/* Health Quiz */}
      {showQuiz && (
        <HealthQuiz 
          onComplete={handleQuizComplete}
          onClose={handleQuizClose}
        />
      )}

      {/* Subscription Plan */}
      {showSubscription && (
        <SubscriptionPlan 
          onSubscribe={handleSubscriptionSubscribe}
          onClose={handleSubscriptionClose}
        />
      )}
    </div>
  );
}

export default App;