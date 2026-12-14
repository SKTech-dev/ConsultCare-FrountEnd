import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  ArrowUpRight,
  Check,
  Clock,
  HeartPulse,
  MessageCircle,
  Scale,
  ShieldCheck,
  Users,
} from "lucide-react";
import PlatformLayout from "../components/PlatformLayout";
import {
  INCLUDED_IN_CONSULTATIONS,
  PAYMENT_NOTES,
  PRICING_CATEGORIES,
  PRICING_CURRENCY,
} from "../data/pricing";
import "./pricing.css";

const CATEGORY_ICONS = {
  medical: HeartPulse,
  legal: Scale,
  counselling: MessageCircle,
  clinics: Users,
};

export default function Pricing() {
  const { isAuthenticated } = useSelector((state) => state.auth);
  const [selectedCategory, setSelectedCategory] = useState("all");

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Pricing & fees | ConsultCare";
    return () => {
      document.title = "ConsultCare";
    };
  }, []);

  const visibleCategories =
    selectedCategory === "all"
      ? PRICING_CATEGORIES
      : PRICING_CATEGORIES.filter((category) => category.id === selectedCategory);

  return (
    <PlatformLayout>
      <div className="cc-pricing">
        <section className="cc-pricing-hero" aria-labelledby="pricing-title">
          <div className="cc-pricing-hero-copy">
            <p className="cc-eyebrow">
              <span /> SERVICE PRICING · {PRICING_CURRENCY}
            </p>
            <h1 id="pricing-title">Transparent consultation pricing.</h1>
            <p className="cc-pricing-intro">
              Consultation and online clinic fees on ConsultCare are structured
              tier-wise in Sri Lankan Rupees ({PRICING_CURRENCY}). Each verified
              professional sets their fee within the applicable tier, and the exact
              total is always shown before you confirm and pay.
            </p>
          </div>
          <div className="cc-pricing-currency-card">
            <span className="cc-eyebrow">BILLING CURRENCY &amp; CHECKOUT</span>
            <strong>{PRICING_CURRENCY} (Sri Lankan Rupees)</strong>
            <p>
              All displayed fee ranges are in {PRICING_CURRENCY}. Online card and
              bank payments are processed securely via PAYable (Payments.lk) with no
              hidden checkout fees.
            </p>
          </div>
        </section>

        <section className="cc-pricing-overview" aria-label="Fee range overview">
          <div className="cc-pricing-filter" role="group" aria-label="Filter pricing by service">
            <button
              type="button"
              className="cc-pricing-filter-btn"
              aria-pressed={selectedCategory === "all"}
              onClick={() => setSelectedCategory("all")}
            >
              All services
            </button>
            {PRICING_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                className="cc-pricing-filter-btn"
                aria-pressed={selectedCategory === category.id}
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.shortLabel}
              </button>
            ))}
          </div>

          <div className="cc-pricing-summary-grid">
            {PRICING_CATEGORIES.map((category) => {
              const Icon = CATEGORY_ICONS[category.id] || ShieldCheck;
              const active = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  className={
                    "cc-pricing-summary-card" + (active ? " is-active" : "")
                  }
                  aria-pressed={active}
                  onClick={() =>
                    setSelectedCategory((current) =>
                      current === category.id ? "all" : category.id
                    )
                  }
                >
                  <div className="cc-pricing-summary-top">
                    <span className="cc-pricing-summary-icon">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <span className="cc-pricing-summary-unit">{category.unit}</span>
                  </div>
                  <h2>{category.shortLabel}</h2>
                  <p className="cc-pricing-summary-range">{category.summaryRange}</p>
                </button>
              );
            })}
          </div>
        </section>

        <div className="cc-pricing-sections">
          {visibleCategories.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || ShieldCheck;
            return (
              <section
                key={category.id}
                id={`pricing-${category.id}`}
                className="cc-pricing-category"
                aria-labelledby={`heading-${category.id}`}
              >
                <div className="cc-pricing-category-head">
                  <div className="cc-pricing-category-title-wrap">
                    <span className="cc-pricing-category-icon">
                      <Icon size={22} aria-hidden="true" />
                    </span>
                    <div>
                      <h2 id={`heading-${category.id}`}>{category.name}</h2>
                      <p>{category.subtitle}</p>
                    </div>
                  </div>
                  <div className="cc-pricing-range-badge">
                    <span>Typical range</span>
                    <strong>{category.summaryRange}</strong>
                  </div>
                </div>

                <div className="cc-pricing-tier-grid">
                  {category.tiers.map((tier) => (
                    <article className="cc-pricing-tier-card" key={tier.code}>
                      <div className="cc-pricing-tier-meta">
                        <span className="cc-pricing-tier-code">{tier.code}</span>
                        <span className="cc-pricing-tier-duration">
                          <Clock size={13} aria-hidden="true" />
                          {tier.duration}
                        </span>
                      </div>
                      <h3>{tier.name}</h3>
                      <div className="cc-pricing-tier-price">
                        <strong>{tier.priceRange}</strong>
                        <span>{category.unit}</span>
                      </div>
                      <p className="cc-pricing-tier-desc">{tier.description}</p>
                      <ul className="cc-pricing-tier-list">
                        {tier.includes.map((item) => (
                          <li key={item}>
                            <Check size={15} aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        <section className="cc-pricing-info-grid" aria-label="Billing and session details">
          <article className="cc-pricing-info-card">
            <p className="cc-eyebrow">STANDARD INCLUSIONS</p>
            <h2>What&apos;s included in every session</h2>
            <ul className="cc-pricing-info-list">
              {INCLUDED_IN_CONSULTATIONS.map((item) => (
                <li key={item}>
                  <Check size={16} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="cc-pricing-info-card">
            <p className="cc-eyebrow">CURRENCY, CHECKOUT &amp; REFUNDS</p>
            <h2>How billing works</h2>
            <ul className="cc-pricing-info-list">
              {PAYMENT_NOTES.map((note) => (
                <li key={note}>
                  <ShieldCheck size={16} aria-hidden="true" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
            <div className="cc-pricing-policy-links">
              <Link to="/refund-policy">Cancellation &amp; refund policy</Link>
              <Link to="/terms">Terms of use</Link>
              <Link to="/contact">Contact us</Link>
            </div>
          </article>
        </section>

        <section className="cc-pricing-cta" aria-label="Get started">
          <div>
            <p className="cc-eyebrow">READY TO BOOK</p>
            <h2>View exact professional fees and available session times.</h2>
            <p>
              Sign in or create a free ConsultCare account to browse verified doctors,
              lawyers, counsellors, and upcoming online clinics with exact LKR pricing.
            </p>
          </div>
          <div className="cc-pricing-cta-actions">
            {isAuthenticated ? (
              <Link className="cc-button" to="/app">
                Go to my dashboard <ArrowUpRight size={18} />
              </Link>
            ) : (
              <>
                <Link className="cc-button" to="/signup">
                  Create an account <ArrowUpRight size={18} />
                </Link>
                <Link className="cc-pricing-secondary-btn" to="/login">
                  Log in
                </Link>
              </>
            )}
            <Link className="cc-pricing-secondary-btn" to="/contact">
              Ask a question
            </Link>
          </div>
        </section>
      </div>
    </PlatformLayout>
  );
}
