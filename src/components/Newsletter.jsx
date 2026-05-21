const Newsletter = () => {
  return (
    <section className="newsletter section-padding container">
      <div className="newsletter__inner reveal">
        <h2 className="newsletter__title">Join The Inner Circle</h2>
        <p className="newsletter__desc">Subscribe to receive exclusive access to our newest collections, private viewing invitations, and insights into the world of luxury handlooms.</p>
        <form className="newsletter__form" onSubmit={(e) => e.preventDefault()}>
          <input type="email" placeholder="Enter your email address" className="newsletter__input" required />
          <button type="submit" className="newsletter__btn">Subscribe</button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;
