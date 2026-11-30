
import { useEffect, useState } from "react";
import { Analytics } from "@vercel/analytics/react";
import "./App.css";

const WHATSAPP_NUMBER = "254115827477";

const gallery = [
  {
    title: "Soft Glam",
    category: "Everyday elegance",
    className: "photo-one",
    image: "/images/makeup-1.jpeg",
  },
  {
    title: "Bridal Beauty",
    category: "Your special day",
    className: "photo-two",
    image: "/images/makeup-2.jpeg",
  },
  {
    title: "Bold & Beautiful",
    category: "A statement look",
    className: "photo-three",
    image: "/images/makeup-3.jpeg",
  },
  {
    title: "Flawless Finish",
    category: "Beauty in detail",
    className: "photo-four",
    image: "/images/makeup-4.jpeg",
  },
];

const reviews = [
  "/images/review-1.jpeg",
  "/images/review-2.jpeg",
  "/images/review-3.jpeg",
  "/images/review-4.jpeg",
];

const tutorials = [
  {
    title: "Creating the perfect soft glam",
    category: "MAKEUP TUTORIAL",
    className: "tutorial-one",
  },
  {
    title: "A beautiful eye makeup look",
    category: "BEAUTY LESSON",
    className: "tutorial-two",
  },
  {
    title: "Makeup tips for beginners",
    category: "LEARN WITH MITCH",
    className: "tutorial-three",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [appointmentType, setAppointmentType] = useState("studio");
  const [inspirationPhoto, setInspirationPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState("");

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inspirationPhoto) {
      setPhotoPreview("");
      return;
    }

    const imageUrl = URL.createObjectURL(inspirationPhoto);
    setPhotoPreview(imageUrl);

    return () => URL.revokeObjectURL(imageUrl);
  }, [inspirationPhoto]);

  function handlePhotoChange(event) {
    const file = event.target.files[0];

    if (!file) {
      setInspirationPhoto(null);
      return;
    }

    if (!file.type.startsWith("image/")) {
      alert("Please choose an image file.");
      event.target.value = "";
      setInspirationPhoto(null);
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Please choose an image smaller than 5 MB.");
      event.target.value = "";
      setInspirationPhoto(null);
      return;
    }

    setInspirationPhoto(file);
  }

  function handleBooking(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const name = formData.get("name");
    const phone = formData.get("phone");
    const service = formData.get("service");
    const date = formData.get("date");
    const time = formData.get("time");
    const eventType = formData.get("event");
    const notes = formData.get("notes");
    const location = formData.get("location");

    const appointmentLabel =
      appointmentType === "house-call"
        ? "House call"
        : "At the studio";

    const message = `Hello Mitch Makeup Studio! I'd like to request a makeup appointment.

Name: ${name}
Phone: ${phone}
Makeup service: ${service}
Event: ${eventType || "Not specified"}
Appointment type: ${appointmentLabel}
${
  appointmentType === "house-call"
    ? `House-call location/address: ${location || "Not provided"}`
    : ""
}
Preferred date: ${date}
Preferred time: ${time}
Inspiration photo: ${
      inspirationPhoto
        ? `${inspirationPhoto.name} (I will attach it in this WhatsApp chat)`
        : "Not provided"
    }
Additional details: ${notes || "None"}

Please let me know if this appointment is available. I understand that my booking is not confirmed until you reply${
      appointmentType === "house-call"
        ? " and confirm house-call availability and any travel fee"
        : ""
    }.`;

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <main>
      {/* NAVIGATION */}
      <nav className="navbar">
        <a href="#home" className="brand">
          <span className="brand-name">MITCH</span>
          <span className="brand-subtitle">MAKEUP STUDIO</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          <a href="#portfolio" onClick={() => setMenuOpen(false)}>
            Portfolio
          </a>

          <a href="#about" onClick={() => setMenuOpen(false)}>
            The Artist
          </a>

          <a href="#tutorials" onClick={() => setMenuOpen(false)}>
            Free Tutorials
          </a>

          <a href="#reviews" onClick={() => setMenuOpen(false)}>
            Reviews
          </a>

          <a
            href="#booking"
            className="nav-book"
            onClick={() => setMenuOpen(false)}
          >
            Book an Appointment
          </a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-glow" />

        <div className="hero-content">
          <p className="eyebrow reveal">
            MAKEUP ARTISTRY · BEAUTY · EDUCATION
          </p>

          <h1 className="hero-title reveal">
            Beauty is
            <span> an art.</span>
          </h1>

          <p className="hero-description reveal">
            Discover your beauty, celebrate your moments,
            and learn the art of makeup with Mitch.
          </p>

          <div className="hero-actions reveal">
            <a href="#portfolio" className="button button-gold">
              Explore the beauty <span>↗</span>
            </a>

            <a href="#tutorials" className="button button-outline">
              Watch free tutorials
            </a>
          </div>
        </div>

        {/* Hero photo stays beside the text */}
        <div className="hero-visual">
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />

          <div className="hero-image-frame">
            <div className="hero-image-placeholder">
              <img
                src="/images/hero-background.jpeg"
                alt="Makeup artistry by Mitch Makeup Studio"
                className="hero-portrait"
              />
            </div>
          </div>

          <div className="floating-note note-top">
            <span className="note-star">✦</span>
            <span>Made with love</span>
          </div>

          <div className="floating-note note-bottom">
            <span className="note-number">01</span>
            <span>Beauty, elevated.</span>
          </div>
        </div>

        <div className="hero-bottom">
          <span>YOUR BEAUTY. YOUR MOMENT.</span>
          <a href="#portfolio">SCROLL TO DISCOVER ↓</a>
        </div>
      </section>

      {/* WELCOME SECTION */}
      <section className="intro section-padding" id="about">
        <div className="intro-label reveal">
          <span className="section-number">01 /</span>
          <span>WELCOME TO MITCH</span>
        </div>

        <div className="intro-layout">
          <div className="intro-image reveal">
            <img
              src="/images/hero-side.jpeg"
              alt="Makeup artistry at Mitch Makeup Studio"
              className="intro-portrait"
            />
          </div>

          <div className="intro-content reveal">
            <h2>
              A little makeup.
              <br />
              <em>A lot of confidence.</em>
            </h2>

            <p>
              Every face tells a story. At Mitch Makeup Studio, beauty is
              about bringing out what makes you feel confident, radiant
              and beautifully yourself.
            </p>

            <a href="#booking" className="text-link">
              Let's create your look <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section className="portfolio section-padding" id="portfolio">
        <div className="section-heading reveal">
          <div>
            <p className="eyebrow">THE ARTISTRY</p>
            <h2>
              Beauty in <em>every detail.</em>
            </h2>
          </div>

          <p className="section-description">
            A collection of looks created to make every moment unforgettable.
          </p>
        </div>

        <div className="gallery-grid">
          {gallery.map((item) => (
            <article
              className={`gallery-card reveal ${item.className}`}
              key={item.title}
            >
              <div className="gallery-image">
                <img
                  src={item.image}
                  alt={`${item.title} makeup by Mitch Makeup Studio`}
                  className="gallery-portrait"
                  loading="lazy"
                />

                <span className="gallery-overlay">
                  <span>{item.category}</span>
                  <h3>{item.title}</h3>
                  <span className="gallery-arrow">↗</span>
                </span>
              </div>
            </article>
          ))}
        </div>

        <p className="gallery-note reveal">
          Every look tells a story. Which one will be yours?
        </p>
      </section>

      {/* MEET THE ARTIST */}
      <section className="artist-section section-padding">
        <div className="artist-image reveal">
          <div className="artist-image-placeholder">
            <img
              src="/images/michelle-artist.jpeg"
              alt="Michelle, makeup artist at Mitch Makeup Studio"
              className="artist-portrait"
            />
          </div>
        </div>

        <div className="artist-content reveal">
          <p className="eyebrow">MEET THE ARTIST</p>

          <h2>
            Beauty is personal.
            <br />
            <em>So is my artistry.</em>
          </h2>

          <p>
            Makeup is more than a look. It's the confidence you carry,
            the smile you share and the memories you make.
          </p>

          <p>
            At Mitch Makeup Studio, every client deserves to feel
            special, celebrated and beautifully seen.
          </p>

          <a href="#booking" className="text-link">
            Meet your makeup artist <span>↗</span>
          </a>
        </div>
      </section>

      {/* FREE TUTORIALS */}
      <section className="tutorials section-padding" id="tutorials">
        <div className="section-heading reveal">
          <div>
            <p className="eyebrow">THE BEAUTY CLASSROOM</p>
            <h2>
              Learn beauty.
              <br />
              <em>For free.</em>
            </h2>
          </div>

          <p className="section-description">
            Makeup tips, tutorials and inspiration to help you
            discover your own beauty.
          </p>
        </div>

        <div className="tutorial-grid">
          {tutorials.map((tutorial) => (
            <article className="tutorial-card reveal" key={tutorial.title}>
              <div className={`tutorial-image ${tutorial.className}`}>
                <span className="tutorial-coming-soon">
                  COMING SOON
                </span>
              </div>

              <p className="eyebrow">{tutorial.category}</p>
              <h3>{tutorial.title}</h3>

              <p className="tutorial-description">
                A beauty lesson from Mitch is on its way.
              </p>
            </article>
          ))}
        </div>

        <div className="tutorial-footer reveal">
          <p>Beautiful things are meant to be shared.</p>
          <span className="tutorial-update-note">
            New tutorials will be added here.
          </span>
        </div>
      </section>

      {/* CLIENT REVIEWS */}
      <section className="reviews section-padding" id="reviews">
        <div className="reviews-heading reveal">
          <p className="eyebrow">KIND WORDS</p>

          <h2>
            Beauty is better
            <br />
            <em>when it's shared.</em>
          </h2>

          <p className="section-description">
            Real words from clients who have experienced the beauty
            of Mitch Makeup Studio.
          </p>
        </div>

        <div className="reviews-grid">
          {reviews.map((reviewImage, index) => (
            <article className="review-image-card reveal" key={reviewImage}>
              <img
                src={reviewImage}
                alt={`Client review ${index + 1} for Mitch Makeup Studio`}
                loading="lazy"
              />
            </article>
          ))}
        </div>
      </section>

      {/* SOCIAL MEDIA */}
      <section className="social-section section-padding" id="social">
        <div className="social-content reveal">
          <p className="eyebrow">STAY IN THE BEAUTY LOOP</p>

          <h2>
            Follow the
            <br />
            <em>beauty journey.</em>
          </h2>

          <p>
            More makeup looks, tutorials and behind-the-scenes moments
            await you on social media.
          </p>

          <div className="social-links">
            <a href="#social">Instagram ↗</a>
            <a href="#social">TikTok ↗</a>
            <a href="#social">Facebook ↗</a>
          </div>
        </div>

        <div className="social-decoration">
          <span className="social-big-letter">M</span>
          <span className="social-small-text">MITCH MAKEUP STUDIO</span>
        </div>
      </section>

      {/* BOOKING */}
      <section className="booking section-padding" id="booking">
        <div className="booking-heading reveal">
          <p className="eyebrow">YOUR BEAUTY MOMENT</p>

          <h2>
            Let's make you
            <br />
            <em>feel beautiful.</em>
          </h2>

          <p>
            Tell us about your special occasion and your preferred
            appointment time. We'll get back to you to confirm.
          </p>
        </div>

        <form className="booking-form reveal" onSubmit={handleBooking}>
          <div className="form-row">
            <label>
              Your name *
              <input
                name="name"
                type="text"
                placeholder="Full name"
                required
              />
            </label>

            <label>
              Phone number *
              <input
                name="phone"
                type="tel"
                placeholder="Your phone number"
                required
              />
            </label>
          </div>

          <label>
            Makeup service *
            <select name="service" required defaultValue="">
              <option value="" disabled>
                Select a service
              </option>
              <option>Bridal makeup</option>
              <option>Soft glam</option>
              <option>Birthday makeup</option>
              <option>Graduation makeup</option>
              <option>Special occasion</option>
              <option>Other</option>
            </select>
          </label>

          <label>
            Event type
            <input
              name="event"
              type="text"
              placeholder="Wedding, birthday, graduation..."
            />
          </label>

          <div className="form-row">
            <label>
              Preferred date *
              <input name="date" type="date" required />
            </label>

            <label>
              Preferred time *
              <input name="time" type="time" required />
            </label>
          </div>

          <fieldset className="appointment-choice">
            <legend>Where would you like your makeup done? *</legend>

            <label className="choice-option">
              <input
                type="radio"
                name="appointmentType"
                value="studio"
                checked={appointmentType === "studio"}
                onChange={() => setAppointmentType("studio")}
              />
              <span>At the studio</span>
            </label>

            <label className="choice-option">
              <input
                type="radio"
                name="appointmentType"
                value="house-call"
                checked={appointmentType === "house-call"}
                onChange={() => setAppointmentType("house-call")}
              />
              <span>House call</span>
            </label>
          </fieldset>

          {appointmentType === "house-call" && (
            <label>
              House-call location / address *
              <input
                name="location"
                type="text"
                placeholder="Enter your area, estate or address"
                required
              />

              <span className="field-help">
                Please provide enough location information for Michelle to check
                whether she can travel to you.
              </span>
            </label>
          )}

          <div className="photo-upload-field">
            <label htmlFor="inspiration-photo">
              Inspiration photo{" "}
              <span className="optional-label">(optional)</span>
            </label>

            <input
              id="inspiration-photo"
              name="inspirationPhoto"
              type="file"
              accept="image/png,image/jpeg,image/webp,image/gif"
              onChange={handlePhotoChange}
            />

            <p className="field-help">
              Upload a photo of the makeup look you would love.
              Maximum size: 5 MB.
            </p>

            {photoPreview && (
              <div className="photo-preview">
                <img
                  src={photoPreview}
                  alt="Your selected makeup inspiration"
                />

                <div className="photo-preview-info">
                  <span>{inspirationPhoto?.name}</span>

                  <button
                    type="button"
                    className="remove-photo"
                    onClick={() => {
                      setInspirationPhoto(null);
                      setPhotoPreview("");

                      const input = document.getElementById(
                        "inspiration-photo"
                      );

                      if (input) input.value = "";
                    }}
                  >
                    Remove photo
                  </button>
                </div>
              </div>
            )}
          </div>

          <label>
            Additional details{" "}
            <span className="optional-label">(optional)</span>

            <textarea
              name="notes"
              rows="4"
              placeholder="Anything else Michelle should know about your look, event or appointment..."
            />
          </label>

          <button type="submit" className="button button-gold form-submit">
            Send booking request on WhatsApp <span>↗</span>
          </button>

          <p className="form-note">
            Your appointment is not confirmed until Michelle replies.
            House calls and any travel fee are subject to confirmation.
            If you selected an inspiration photo, attach it to the WhatsApp chat
            after it opens.
          </p>
        </form>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="brand footer-brand">
          <span className="brand-name">MITCH</span>
          <span className="brand-subtitle">MAKEUP STUDIO</span>
        </a>

        <p>Beauty is an art. Make it yours.</p>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Mitch Makeup Studio</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>

      <a href="#booking" className="floating-book">
        <span>Book your look</span>
        <span>↗</span>
      </a>
      <Analytics />
    </main>
  );
}

export default App;
