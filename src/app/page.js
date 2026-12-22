import Image from "next/image";
import styles from "./page.module.css";

const contact = {
  email: "olandoalvin200@gmail.com",
  instagram: "https://www.instagram.com/honalvinolandopalapala/",
};

const priorities = [
  {
    num: "01",
    title: "Responsive Representation",
    text: "An accessible Member of Parliament who listens, engages, and acts on the concerns of residents across every ward — from Kitisuru to Kangemi.",
  },
  {
    num: "02",
    title: "Youth & Opportunity",
    text: "Championing skills, enterprise, and meaningful pathways for young people so the next generation can thrive in Westlands and beyond.",
  },
  {
    num: "03",
    title: "Inclusive Development",
    text: "Advocating for fair, visible progress that serves all communities — from Runda and Muthaiga to Deep Sea, Githogoro, and Kibagare.",
  },
];

const record = [
  {
    year: "2013",
    title: "First Elected to Office",
    text: "Elected Member of County Assembly for Kitisuru Ward, Westlands Constituency.",
  },
  {
    year: "2017",
    title: "Re-elected by the People",
    text: "Returned to the Nairobi City County Assembly for a second term, reaffirming residents' confidence.",
  },
  {
    year: "2022",
    title: "Third Term of Service",
    text: "Re-elected MCA for Kitisuru Ward on an ODM ticket, continuing dedicated ward-level representation.",
  },
  {
    year: "2027",
    title: "Aspiring MP for Westlands",
    text: "Seeking to represent the people of Westlands Constituency in the National Assembly.",
  },
];

const wards = [
  { name: "Kitisuru", label: "Home Ward", home: true },
  { name: "Parklands / Highridge", label: "Westlands Ward" },
  { name: "Karura", label: "Westlands Ward" },
  { name: "Kangemi", label: "Westlands Ward" },
  { name: "Mountain View", label: "Westlands Ward" },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={`${styles.container} ${styles.headerInner}`}>
          <a className={styles.brand} href="#top" aria-label="Alvin Olando Palapala home">
            <div className={styles.brandMark}>AOP</div>
            <div>
              <span className={styles.brandName}>Alvin Olando Palapala</span>
              <span className={styles.brandSub}>For Westlands · ODM</span>
            </div>
          </a>
          <nav className={styles.nav} aria-label="Primary">
            <a href="#about">About</a>
            <a href="#community">Community</a>
            <a href="#priorities">Priorities</a>
            <a href="#record">Record</a>
            <a href="#westlands">Westlands</a>
            <a className={styles.navCta} href="#contact">Get Involved</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className={styles.hero} aria-label="Introduction">
          <div className={styles.heroBg} aria-hidden="true" />
          <div className={`${styles.container} ${styles.heroInner}`}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>Westlands Constituency &bull; Nairobi</p>
              <h1>
                Proven Leadership.
                <br />
                <span>A New Chapter for Westlands.</span>
              </h1>
              <p className={styles.partyBadge}>
                <span className={styles.partyDot} aria-hidden="true" />
                Orange Democratic Movement (ODM)
              </p>
              <p className={styles.heroLead}>
                Hon. Alvin Olando Palapala is the serving Member of County Assembly for
                Kitisuru Ward and an aspiring Member of Parliament for Westlands
                Constituency in 2027 &mdash; bringing experience, accessibility, and a
                record of public service.
              </p>
              <div className={styles.heroActions}>
                <a className={`${styles.btn} ${styles.btnGold}`} href="#priorities">
                  The Vision
                </a>
                <a className={`${styles.btn} ${styles.btnOutline}`} href="#record">
                  View Record
                </a>
              </div>
            </div>
            <div className={styles.heroPortrait}>
              <div className={styles.heroPortraitFrame} aria-hidden="true" />
              <Image
                className={styles.portraitImg}
                src="/images/alvine-olando.jpeg"
                alt="Portrait of Hon. Alvin Olando Palapala"
                width={2048}
                height={2043}
                priority
              />
              <div className={styles.portraitCaption}>
                <strong>Hon. Alvin Olando</strong>
                <span>MCA, Kitisuru Ward</span>
                <span className={styles.portraitParty}>ODM Party</span>
              </div>
            </div>
          </div>
        </section>

        <div className={styles.trustStrip} aria-label="Key facts">
          <div className={`${styles.container} ${styles.trustGrid}`}>
            <div className={styles.trustItem}>
              <div className={styles.trustValue}>3</div>
              <div className={styles.trustLabel}>Consecutive Terms</div>
            </div>
            <div className={styles.trustItem}>
              <div className={styles.trustValue}>2013</div>
              <div className={styles.trustLabel}>Serving Since</div>
            </div>
            <div className={styles.trustItem}>
              <div className={styles.trustValue}>5</div>
              <div className={styles.trustLabel}>Westlands Wards</div>
            </div>
            <div className={styles.trustItem}>
              <div className={styles.trustValue}>ODM</div>
              <div className={styles.trustLabel}>Party</div>
            </div>
          </div>
        </div>

        <section className={styles.section} id="about">
          <div className={`${styles.container} ${styles.aboutGrid}`}>
            <div className={styles.aboutImage}>
              <Image
                className={styles.aboutImg}
                src="https://images.unsplash.com/photo-1590959651373-a3db0f38a961?auto=format&fit=crop&w=1200&q=80"
                alt="Nairobi city skyline"
                width={1200}
                height={1600}
              />
              <div className={styles.aboutAccent} aria-hidden="true" />
            </div>
            <div className={styles.aboutContent}>
              <div className={styles.sectionHead}>
                <p className={styles.sectionEyebrow}>About Palapala</p>
                <h2>A Leader Rooted in Westlands.</h2>
              </div>
              <p>
                Alvin Olando Palapala, popularly known as <strong>Palapala</strong>, is a
                dedicated public servant and the elected Member of County Assembly for
                Kitisuru Ward in Westlands Constituency, Nairobi City County.
              </p>
              <p>
                A member of the Orange Democratic Movement (ODM), he has earned the trust
                of residents through three consecutive elections &mdash; 2013, 2017, and
                2022 &mdash; serving at the Nairobi City County Assembly with a focus on
                practical leadership and community representation.
              </p>
              <p>
                As Westlands prepares for a new chapter in 2027, Hon. Palapala has
                declared his aspiration to serve as Member of Parliament, offering
                experienced, people-centered leadership for every ward in the
                constituency.
              </p>
              <div className={styles.signature}>
                <div className={styles.sigMark} aria-hidden="true">AOP</div>
                <div className={styles.sigText}>
                  <strong>Hon. Alvin Olando Palapala</strong>
                  <span>MCA, Kitisuru Ward &bull; Westlands, Nairobi</span>
                  <span className={styles.sigParty}>Orange Democratic Movement (ODM)</span>
                </div>
              </div>
            </div>
          </div>
        </section>


        <section className={`${styles.section} ${styles.communitySection}`} id="community">
          <div className={styles.container}>
            <div className={`${styles.sectionHead} ${styles.centered}`}>
              <p className={styles.sectionEyebrow}>Community &amp; Campaign</p>
              <h2>Leadership Is About People.</h2>
              <p>
                Meaningful engagement starts with listening, showing up, and building
                relationships with the people and communities that make Westlands home.
              </p>
            </div>
            <div className={styles.communityGrid}>
              <article className={styles.communityCard}>
                <Image
                  className={`${styles.communityPhoto} ${styles.communityPhotoWide}`}
                  src="/images/community-engagement.webp"
                  alt="Alvin Olando Palapala meeting and engaging with community members outdoors"
                  width={360}
                  height={240}
                  sizes="(max-width: 760px) 100vw, 58vw"
                />
                <div className={styles.communityCaption}>
                  <span className={styles.communityKicker}>Community Engagement</span>
                  <h3>Present in the Community.</h3>
                  <p>Listening, connecting, and engaging with residents.</p>
                </div>
              </article>
              <article className={styles.communityCard}>
                <Image
                  className={`${styles.communityPhoto} ${styles.communityPhotoPortrait}`}
                  src="/images/campaign-support.webp"
                  alt="Portrait of Alvin Olando Palapala's wife"
                  width={320}
                  height={480}
                  sizes="(max-width: 760px) 100vw, 42vw"
                />
                <div className={styles.communityCaption}>
                  <span className={styles.communityKicker}>Campaign Support</span>
                  <h3>Support Along the Journey.</h3>
                  <p>His wife, accompanying and supporting him throughout the campaign.</p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.sectionAlt}`} id="priorities">
          <div className={styles.container}>
            <div className={`${styles.sectionHead} ${styles.centered}`}>
              <p className={styles.sectionEyebrow}>Vision for Westlands</p>
              <h2>Priorities That Put People First.</h2>
              <p>
                A focused agenda for a constituency that deserves responsive
                representation, real opportunity, and development that leaves no community
                behind.
              </p>
            </div>
            <div className={styles.prioritiesGrid}>
              {priorities.map((item) => (
                <article className={styles.priorityCard} key={item.num}>
                  <span className={styles.priorityNum}>{item.num}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section} id="record">
          <div className={`${styles.container} ${styles.recordGrid}`}>
            <div className={styles.recordImageWrap}>
              <Image
                className={styles.recordImg}
                src="https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=1200&q=80"
                alt="Public leadership and civic engagement"
                width={1200}
                height={1600}
              />
              <div className={styles.recordOverlay}>
                <p>
                  &ldquo;Leadership is earned through service, consistency, and the trust
                  of the people you represent.&rdquo;
                </p>
              </div>
            </div>
            <div>
              <div className={styles.sectionHead}>
                <p className={styles.sectionEyebrow}>Public Service Record</p>
                <h2>Experience You Can Trust.</h2>
                <p>
                  A consistent record of elected service in Westlands, built over more
                  than a decade of community leadership.
                </p>
              </div>
              <ul className={styles.timeline}>
                {record.map((item) => (
                  <li key={item.year}>
                    <div className={styles.tYear}>{item.year}</div>
                    <div className={styles.tContent}>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.sectionNavy}`} id="westlands">
          <div className={styles.container}>
            <div className={`${styles.sectionHead} ${styles.centered}`}>
              <p className={`${styles.sectionEyebrow} ${styles.goldEyebrow}`}>
                The Constituency
              </p>
              <h2>One Westlands. Five Wards. Shared Progress.</h2>
              <p>
                Westlands is one of Nairobi&apos;s most dynamic constituencies &mdash;
                home to diverse communities with shared aspirations for accountable
                leadership and inclusive growth.
              </p>
            </div>
            <div className={styles.wardsGrid}>
              {wards.map((ward) => (
                <div
                  className={`${styles.ward} ${ward.home ? styles.wardHome : ""}`}
                  key={ward.name}
                >
                  <div className={styles.wardName}>{ward.name}</div>
                  <div className={styles.wardLabel}>{ward.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.ctaBand} id="contact">
          <div className={`${styles.container} ${styles.ctaInner}`}>
            <div>
              <h2>Join the Journey to 2027.</h2>
              <p>
                Be part of a people-driven movement for a stronger, more inclusive
                Westlands. Reach out, share your voice, and get involved.
              </p>
            </div>
            <div className={styles.ctaActions}>
              <a
                className={`${styles.btn} ${styles.btnDark}`}
                href={`mailto:${contact.email}`}
              >
                Contact Palapala
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.container}>
          <div className={styles.footerGrid}>
            <div className={styles.footerBrand}>
              <a className={styles.brand} href="#top">
                <div className={styles.brandMark}>AOP</div>
                <div>
                  <span className={styles.brandName}>Alvin Olando Palapala</span>
                  <span className={styles.brandSub}>For Westlands · ODM</span>
                </div>
              </a>
              <p>
                A record of service. A vision for progress. Dedicated leadership for the
                people of Westlands Constituency.
              </p>
            </div>
            <div className={styles.footerCol}>
              <h4>Quick Links</h4>
              <ul className={styles.footerLinks}>
                <li><a href="#about">About</a></li>
                <li><a href="#community">Community &amp; Campaign</a></li>
                <li><a href="#priorities">Priorities</a></li>
                <li><a href="#record">Public Record</a></li>
                <li><a href="#westlands">Westlands</a></li>
              </ul>
            </div>
            <div className={styles.footerCol}>
              <h4>Public Profile</h4>
              <ul className={styles.footerLinks}>
                <li>
                  <a href="https://nairobiassembly.go.ke/member/alvin-olando-palapala" target="_blank" rel="noopener noreferrer">
                    Nairobi Assembly
                  </a>
                </li>
                <li>
                  <a href="https://www.elections.co.ke/people/alvin-palapala" target="_blank" rel="noopener noreferrer">
                    Election Record
                  </a>
                </li>
                <li>
                  <a href={contact.instagram} target="_blank" rel="noopener noreferrer">
                    Instagram
                  </a>
                </li>
              </ul>
            </div>
            <div className={`${styles.footerCol} ${styles.footerContact}`}>
              <h4>Contact</h4>
              <p>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </p>
              <p>
                <a href={contact.instagram} target="_blank" rel="noopener noreferrer">
                  @honalvinolandopalapala
                </a>
              </p>
              <p className={styles.footerWard}>Kitisuru Ward &bull; Westlands Constituency</p>
            </div>
          </div>
          <div className={styles.footerBottom}>
            <p>
              &copy; 2026 Hon. Alvin Olando Palapala. All rights reserved. This is a
              draft campaign profile website; verify all details before public use.
            </p>
            <p>Built with care for Westlands.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
