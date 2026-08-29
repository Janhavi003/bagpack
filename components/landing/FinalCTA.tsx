import StartPackingLink from '@/components/landing/StartPackingLink';

export default function FinalCTA() {
  return (
    <section className="section">
      <div className="container">
        <div className="cta">
          <div>
            <h2>Your next trip starts with a better checklist.</h2>
            <p>
              Create your first reusable packing list and make packing easier
              every time.
            </p>
          </div>
          <StartPackingLink />
        </div>
      </div>
    </section>
  );
}
