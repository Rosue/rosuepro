import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import TopNavbar from '../components/TopNavbar';
import { EmailWhatsAppActions } from '../components/ContactActions';
import { javaTutoringOffer, tutoringPackages } from '../data/tutoringOffer';
import {
  SUPPORTED_CURRENCIES,
  buildPackageCheckoutPath,
  formatPackagePrice,
} from '../data/paidPackages';

export default function Tutoring() {
  const [currency, setCurrency] = useState('JMD');
  const mailto = `mailto:rosuepro@gmail.com?subject=${encodeURIComponent(javaTutoringOffer.subject)}&body=${encodeURIComponent(javaTutoringOffer.body)}`;
  const altCurrency = currency === 'JMD' ? 'USD' : 'JMD';

  return (
    <>
      <TopNavbar />
      <main id="main-content" className="container main-content mb-5 tutoring-page">
        <section aria-labelledby="tutoring-heading">
          <p className="service-eyebrow text-center mb-2">ROSUEPRO · LEARNERS WORLDWIDE</p>
          <h1 id="tutoring-heading" className="text-center txt-dark">
            Java tutoring &amp; guided debugging
          </h1>
          <p className="lead text-center mx-auto" style={{ maxWidth: '44rem' }}>
            Choose a 1-on-1 session, a discounted 3-session bundle, or a priority bug-fix slot —
            book and pay securely online via WiPay in JMD or USD.
          </p>

          <div className="d-flex justify-content-center mt-4">
            <div className="currency-toggle" role="group" aria-label="Choose currency">
              {SUPPORTED_CURRENCIES.map((code) => (
                <button
                  key={code}
                  type="button"
                  className={`currency-toggle__btn${currency === code ? ' currency-toggle__btn--active' : ''}`}
                  aria-pressed={currency === code}
                  onClick={() => setCurrency(code)}
                >
                  {code === 'JMD' ? 'JMD (Jamaica)' : 'USD (Worldwide)'}
                </button>
              ))}
            </div>
          </div>

          <div className="row row-cols-1 row-cols-lg-3 g-4 mt-2">
            {tutoringPackages.map((pkg) => {
              const isHighlighted = pkg.id === 'java-bundle-3';
              const priceLabel = formatPackagePrice(pkg.prices[currency], currency);
              const altPriceLabel = formatPackagePrice(pkg.prices[altCurrency], altCurrency);

              return (
                <div className="col" key={pkg.id}>
                  <article
                    className={`card service-card h-100${isHighlighted ? ' service-card-lead' : ''}`}
                  >
                    {pkg.badge ? (
                      <div
                        className={`service-card-lead-badge text-center py-2${
                          !isHighlighted ? ' service-card-badge-subtle' : ''
                        }`}
                      >
                        {pkg.badge}
                      </div>
                    ) : null}
                    <div className="card-body p-4 d-flex flex-column">
                      <h2 className="h4">{pkg.name}</h2>
                      <p className="service-price mt-3 mb-0">{priceLabel}</p>
                      <p className="small text-secondary mb-3">
                        {pkg.unit} · {altPriceLabel}
                      </p>
                      <p>{pkg.summary}</p>
                      <ul className="ps-3 mb-4">
                        {pkg.includes.map((item) => (
                          <li className="mb-2" key={item}>
                            {item}
                          </li>
                        ))}
                      </ul>
                      <Link
                        to={buildPackageCheckoutPath(pkg.id, currency)}
                        className="btn btn-primary btn-whatsapp-pair w-100 mt-auto"
                      >
                        Book &amp; pay {priceLabel} with WiPay
                      </Link>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>

          <div className="service-next-steps mt-4 p-4">
            <div className="row g-4 align-items-center">
              <div className="col-lg-7">
                <h2 className="h4 mb-2">How self-serve booking works</h2>
                <ol className="mb-2 ps-3">
                  <li className="mb-1">
                    Pick your session above and complete secure card checkout on WiPay.
                  </li>
                  <li className="mb-1">
                    Return to RosuePro for instant payment confirmation and your booking reference.
                  </li>
                  <li>
                    Tap WhatsApp (or reply to your receipt) with your preferred time and topic to
                    get your session link.
                  </li>
                </ol>
                <p className="small text-secondary mb-0">{javaTutoringOffer.note}</p>
              </div>
              <div className="col-lg-5">
                <h3 className="h5 mb-2">Questions or custom group session?</h3>
                <p className="small text-secondary mb-3">
                  Not sure which package fits? Message us before paying and we will guide you.
                </p>
                <EmailWhatsAppActions
                  className="contact-actions d-flex flex-column gap-2"
                  mailtoHref={mailto}
                  mailLabel={javaTutoringOffer.action}
                  whatsappMessage={`Hi RosuePro,\n\nI have a question about Java tutoring.\nTopics or problem: \nExperience level: \nPreferred time: `}
                  buttonClassEmail="btn btn-outline-primary btn-whatsapp-pair w-100"
                  buttonClassWhatsApp="btn btn-whatsapp btn-whatsapp-pair w-100"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
