/**
 * The privacy policy, as data.
 *
 * It lives here rather than in a web page the app loads for three reasons.
 * A policy fetched over the network is unreadable on a plane, it breaks the
 * moment the host or the URL changes, and App Review Guideline 5.1.1(i) wants
 * the policy reachable *inside* the app — a link that 404s is worse than no
 * link. The published copy at easewellness.org/privacy-policy is the same
 * text; `docs/legal/privacy-policy-final.md` is the source both come from.
 *
 * Two rules govern edits here:
 *
 *   1. Every factual claim must be true of the build that ships it. "No
 *      analytics SDK", "stored in Seoul", "runs entirely on your device" are
 *      statements a regulator can check against the binary. When a feature
 *      lands or leaves, this file changes in the same commit.
 *   2. Nothing is promised that the app cannot do. Clause 6.1 says account
 *      creation links to this policy, so the sign-in screen carries the link;
 *      Clause 11.1 says erasure is at Settings → Delete my account, so that
 *      is where it stays.
 *
 * Bumping LAST_UPDATED is what makes Clause 15.1's notice obligation real,
 * so change it only for a substantive edit, never for wording.
 */

/** A paragraph may carry **bold** runs; nothing else is marked up. */
export type Block =
  | { kind: "p"; text: string }
  | { kind: "list"; items: string[] }
  /** Term-and-body pairs. Replaces the tables in the written policy, which a
   *  phone cannot render without horizontal scrolling. */
  | { kind: "defs"; items: { term: string; body: string }[] };

export type Clause = { n: number; title: string; blocks: Block[] };

export const EFFECTIVE_DATE = "1 December 2026";
export const LAST_UPDATED = "1 December 2026";

export const POLICY_URL = "https://easewellness.org/privacy-policy";

/**
 * The version of the notice a person agreed to.
 *
 * DPDP section 6 requires consent to be specific and informed, which means a
 * record of *what* was agreed, not merely that something was. Tied to the
 * policy date so the two cannot drift: change LAST_UPDATED for a substantive
 * edit and the stored consent no longer matches, which is the signal that
 * fresh consent is needed under Clause 15.1.
 */
export const CONSENT_VERSION = LAST_UPDATED;

/** One address for everything. Three addresses across two domains is how a
 *  grievance goes unanswered and a DPDP obligation gets missed. */
export const CONTACT_EMAIL = "easehealthapp@gmail.com";

export const SUMMARY =
  "Ease keeps your cycle and health logs in your own account, stored in the " +
  "Republic of Korea. " +
  "Other users cannot see them, and our personnel do not access them except in " +
  "the limited cases in Clause 7.3. We do not sell your data and we do not use " +
  "it for advertising. One service provider — Supabase — stores it for us. You " +
  "can withdraw your consent and delete your account at any time from inside " +
  "the app. Ease is free: there are no purchases and no payment data.";

export const PRIVACY_POLICY: Clause[] = [
  {
    n: 1,
    title: "Who we are",
    blocks: [
      {
        kind: "p",
        text:
          "1.1 This Privacy Policy is issued by **Charvaya Private Limited**, incorporated " +
          "under the Companies Act, 2013, registered office at Ease Office, Third Floor, " +
          "B-6/B, Vijay Nagar, Delhi, corporate identity number U62011DC2026PTC476771 " +
          '(the "Company", "we", "us", "our").',
      },
      {
        kind: "p",
        text:
          "1.2 For the purposes of the DPDP Act, the Company is the Data Fiduciary for the " +
          "Personal Data described here, and you are the Data Principal.",
      },
      {
        kind: "p",
        text:
          "1.3 This Privacy Policy forms part of the Ease Terms of Use and is the notice " +
          "required under section 5 of the DPDP Act.",
      },
    ],
  },
  {
    n: 2,
    title: "Definitions",
    blocks: [
      { kind: "p", text: "2.1 In this Privacy Policy:" },
      {
        kind: "defs",
        items: [
          { term: "App", body: "the Ease mobile application for iOS and Android, including updates." },
          {
            term: "Applicable Law",
            body:
              "the laws in force in India that apply to the Company, the App or the " +
              "Services, including the DPDP Act and the Information Technology Act, 2000.",
          },
          { term: "Board", body: "the Data Protection Board of India." },
          {
            term: "DPDP Act",
            body:
              "the Digital Personal Data Protection Act, 2023 and the rules made under it, " +
              "as amended.",
          },
          {
            term: "Data Fiduciary, Data Principal, Data Processor, Personal Data, Personal Data Breach",
            body: "have the meanings given in the DPDP Act.",
          },
          {
            term: "Health Data",
            body:
              "Personal Data about your menstrual cycle, symptoms, physical or mental " +
              "wellbeing, sleep or lifestyle, including the data in Clause 4.2.2. The DPDP " +
              "Act creates no separate category for health data; we apply the additional " +
              "safeguards in Clause 7 to it regardless.",
          },
          {
            term: "Platform Provider",
            body:
              "Apple Inc. or Google LLC as operator of the app store you obtained the App " +
              "from, or as provider of a sign-in service you use.",
          },
          {
            term: "Services",
            body: "the App, easewellness.org, and related features and support.",
          },
        ],
      },
      {
        kind: "p",
        text:
          '2.2 "Including" is illustrative and does not limit what precedes it. A reference ' +
          "to a statute includes rules made under it, as amended.",
      },
    ],
  },
  {
    n: 3,
    title: "Scope",
    blocks: [
      {
        kind: "p",
        text:
          "3.1 This Privacy Policy covers Personal Data the Company processes through the " +
          "Services. It does not cover any Platform Provider or other third party you reach " +
          "from the App; each processes data as an independent Data Fiduciary under its own " +
          "policy.",
      },
      {
        kind: "p",
        text:
          "3.2 The Services are offered worldwide. Your Personal Data is stored in the " +
          "Republic of Korea " +
          "(Clause 8.1) wherever you are. If you are in the European Economic Area, the " +
          "United Kingdom or Switzerland, Clause 17 sets out the additional rights and " +
          "safeguards that apply to you and prevails over anything in this Privacy Policy " +
          "that conflicts with it.",
      },
    ],
  },
  {
    n: 4,
    title: "What we collect",
    blocks: [
      {
        kind: "p",
        text:
          "4.1 We collect only what you give us or what is generated as you use the " +
          "Services. The App contains **no advertising SDK, no analytics SDK and no " +
          "tracking pixel**. It does not collect your location, contacts, photos, " +
          "microphone or camera. It does not read from or write to Apple Health or " +
          "Google Fit.",
      },
      { kind: "p", text: "4.2 We process these categories:" },
      {
        kind: "defs",
        items: [
          {
            term: "4.2.1 Account data",
            body:
              "your email address; your name, if you give one; your date of birth, which is " +
              "required to confirm you are 18 or over (Clause 12); and a randomly generated " +
              "account identifier. If you sign in with Apple, we receive only the identity " +
              "token Apple issues, containing your email address (or Apple's private relay " +
              "address, if you hide yours) and your name where provided. We never receive " +
              "your Apple password.",
          },
          {
            term: "4.2.2 Health Data",
            body:
              "bleeding days and flow level; symptoms and their severity; energy, mood, " +
              "stress, sleep duration, sleep quality and water entries; movement and " +
              "exercise entries; free-text notes you write on a day; your typical cycle " +
              "length, period length and last period start date; and the focus areas and " +
              "baseline symptoms you choose during onboarding. We may also store optional " +
              "onboarding answers about your energy rhythm, sleep tendency and preferred " +
              "movement.",
          },
          {
            term: "4.2.3 Calendar data",
            body:
              "events and tasks you create inside Ease: title, date, times, location, notes " +
              "and whether a task is done. Ease does not import from, read or write to " +
              "Google Calendar, Apple Calendar or any external calendar.",
          },
          {
            term: "4.2.4 Progress data",
            body: "which badges you have earned and the date each was earned.",
          },
          {
            term: "4.2.5 Support data",
            body: "the content of correspondence you send us and our replies.",
          },
        ],
      },
      {
        kind: "p",
        text:
          "4.3 **Ease is free.** There are no in-app purchases or subscriptions. We do not " +
          "collect, receive or store payment card details or any other payment instrument, " +
          "and no payment processor receives your data.",
      },
      {
        kind: "p",
        text:
          "4.4 **On-device analysis.** The App looks for patterns in what you log — for " +
          "example whether short nights coincide with heavier symptoms. **This analysis " +
          "runs entirely on your device.** Results are shown to you; they are not " +
          "transmitted to us, stored on our servers, or used to build a profile of you.",
      },
    ],
  },
  {
    n: 5,
    title: "Why we process it",
    blocks: [
      { kind: "p", text: "5.1 We process each category only for the purposes below." },
      {
        kind: "defs",
        items: [
          {
            term: "Account data",
            body:
              "Creating and securing your account; signing in on another device; confirming " +
              "you are 18 or over; contacting you about the Services. Basis: Consent.",
          },
          {
            term: "Health Data",
            body:
              "Showing where you are in your cycle; displaying your history; enabling " +
              "on-device pattern analysis; tailoring the general guidance shown to you. " +
              "Basis: Consent.",
          },
          {
            term: "Calendar data",
            body:
              "Displaying the events and tasks you create alongside your cycle phases. " +
              "Basis: Consent.",
          },
          { term: "Progress data", body: "Showing your streak and badges. Basis: Consent." },
          {
            term: "Support data",
            body:
              "Answering your queries, requests and grievances. Basis: Consent; compliance " +
              "with Applicable Law.",
          },
        ],
      },
      {
        kind: "p",
        text:
          "5.2 We may process Personal Data without Consent where section 7 of the DPDP Act " +
          "permits it for a legitimate use, including to comply with a law or a lawful order.",
      },
      {
        kind: "p",
        text:
          "5.3 We do not profile you for advertising, make automated decisions producing " +
          "legal or similarly significant effects, or use your Personal Data to train " +
          "machine-learning models.",
      },
    ],
  },
  {
    n: 6,
    title: "Consent and withdrawal",
    blocks: [
      {
        kind: "p",
        text:
          "6.1 **How Consent is given.** Before any Health Data is collected, the first " +
          "screen of onboarding shows an itemised notice: each category of Personal Data, " +
          "the purpose it is used for, what we never do with it, how to withdraw, and a " +
          "link to this Privacy Policy. You consent by ticking a box that starts unticked " +
          "and then continuing; nothing is collected until you do. Silence, inactivity, a " +
          "preselected box or continued use alone is not Consent. We record which version " +
          "of the notice you agreed to and when. This is separate from accepting the Terms.",
      },
      {
        kind: "p",
        text:
          "6.2 **Withdrawing Consent.** Under section 6(4) of the DPDP Act you may withdraw " +
          "Consent at any time, as easily as you gave it. Ease cannot function without " +
          "account data and Health Data, so withdrawing Consent closes your account and " +
          "erases your Personal Data under Clause 10.",
      },
      {
        kind: "p",
        text:
          "To withdraw: open **Settings → Delete my account** in the App. You may also " +
          `write to ${CONTACT_EMAIL} and we will do it for you.`,
      },
      {
        kind: "p",
        text:
          "6.3 Withdrawal does not affect processing carried out before it. Afterwards we " +
          "stop processing the relevant Personal Data, and require our Data Processor to " +
          "stop, within a reasonable time, except where Applicable Law requires retention.",
      },
    ],
  },
  {
    n: 7,
    title: "Safeguards for Health Data",
    blocks: [
      {
        kind: "p",
        text:
          "7.1 We do not use Health Data for advertising or marketing, and we do not allow " +
          "anyone else to.",
      },
      {
        kind: "p",
        text:
          "7.2 We do not disclose Health Data to any insurer, employer, data broker or " +
          "advertiser.",
      },
      {
        kind: "p",
        text:
          "7.3 Access within the Company is limited to authorised personnel bound by " +
          "confidentiality obligations. We do not access your Health Data except: (a) to " +
          "resolve a support issue you raised and gave permission for; (b) where Applicable " +
          "Law or a lawful order requires it; or (c) to the extent strictly necessary to " +
          "investigate or remedy a security incident.",
      },
      {
        kind: "p",
        text:
          "7.4 **Other users cannot access your Health Data.** This is enforced by " +
          "row-level security inside the database itself, not only by application code — " +
          "every row is readable and writable only by the account that owns it.",
      },
      {
        kind: "p",
        text: "7.5 We collect and keep only the Health Data the App needs to provide the Services.",
      },
    ],
  },
  {
    n: 8,
    title: "Storage, security, processors and transfers",
    blocks: [
      {
        kind: "p",
        text:
          "8.1 **Storage.** Your account data, Health Data, calendar data and progress data " +
          "are stored in a managed PostgreSQL database operated for us by **Supabase, " +
          "hosted in Seoul, Republic of Korea (AWS ap-northeast-2)**. A copy is also stored on your device " +
          "so the App works offline.",
      },
      {
        kind: "p",
        text:
          "8.2 **Security.** We maintain reasonable safeguards against a Personal Data " +
          "Breach, including row-level security on every table, encryption in transit using " +
          "TLS, encryption at rest, and restriction of privileged server-side operations.",
      },
      { kind: "p", text: "8.3 **Recipients.** We share Personal Data only with:" },
      {
        kind: "defs",
        items: [
          {
            term: "Supabase",
            body:
              "All categories in Clause 4.2 except support data. Role: Data Processor — " +
              "database and authentication hosting. Location: Republic of Korea (Seoul).",
          },
          {
            term: "Apple",
            body:
              "The identity token, only if you use Sign in with Apple. Role: independent " +
              "Data Fiduciary under its own policy. Location: outside India.",
          },
        ],
      },
      {
        kind: "p",
        text:
          "8.4 **Transfers outside India.** Your Personal Data, including Health Data, is " +
          "stored in the Republic of Korea and is therefore transferred outside India. If you use " +
          "Sign in with Apple, Apple processes your sign-in outside India under its own " +
          "policy. Section 16 of the DPDP Act permits such transfers except to a country " +
          "the Central Government has restricted by notification; we will not transfer " +
          "Personal Data to any restricted country.",
      },
      {
        kind: "p",
        text:
          "8.5 We engage Data Processors only under a contract requiring them to process " +
          "Personal Data on our instructions and maintain appropriate safeguards.",
      },
    ],
  },
  {
    n: 9,
    title: "Disclosure",
    blocks: [
      { kind: "p", text: "9.1 **We do not sell your Personal Data.**" },
      {
        kind: "p",
        text:
          "9.2 We may disclose Personal Data where Applicable Law, a court or a competent " +
          "authority requires it. Where we lawfully can, we will tell you first.",
      },
      {
        kind: "p",
        text:
          "9.3 On a merger, acquisition or transfer of business, Personal Data may pass to " +
          "the successor, who will be bound by this Privacy Policy. We will notify you " +
          "before your Personal Data becomes subject to a different policy.",
      },
    ],
  },
  {
    n: 10,
    title: "Retention and erasure",
    blocks: [
      {
        kind: "p",
        text:
          "10.1 We keep your Personal Data while your account is open, so your history " +
          "stays available to you.",
      },
      { kind: "p", text: "10.2 When you delete your account or withdraw Consent under Clause 6.2:" },
      {
        kind: "list",
        items: [
          "your account data, Health Data, calendar data and progress data are permanently " +
            "erased from our production database without delay, together with your " +
            "authentication record;",
          "the copy on your device is erased at the same time, and in any event when you " +
            "uninstall the App;",
          "support correspondence is kept for up to 12 months from the last correspondence, " +
            "then deleted;",
          "deleted data may persist in our hosting provider's encrypted backups for a " +
            "limited period set by that provider's backup schedule, after which it is " +
            "overwritten. We do not restore or use backup data except for disaster recovery.",
        ],
      },
      {
        kind: "p",
        text:
          "10.3 We may retain limited records — for example grievance records and processing " +
          "logs — where and for as long as Applicable Law requires.",
      },
    ],
  },
  {
    n: 11,
    title: "Your rights and duties",
    blocks: [
      { kind: "p", text: "11.1 Subject to the DPDP Act you have the right to:" },
      {
        kind: "list",
        items: [
          "obtain a summary of the Personal Data we process, the processing we carry out, " +
            "and the identities of those it has been shared with (section 11);",
          "have your Personal Data corrected, completed, updated or erased (section 12). " +
            "Most of it can be edited directly in the App; erasure is at Settings → Delete " +
            "my account;",
          "withdraw your Consent (Clause 6);",
          "have grievances redressed (Clause 14, section 13); and",
          "nominate another individual to exercise your rights if you die or become " +
            `incapacitated (section 14), by writing to ${CONTACT_EMAIL}.`,
        ],
      },
      {
        kind: "p",
        text:
          `11.2 Exercise any right in the App or by writing to ${CONTACT_EMAIL}. We respond ` +
          "within 30 days, or sooner where Applicable Law requires. We may verify your " +
          "identity first.",
      },
      {
        kind: "p",
        text:
          "11.3 Under section 15 of the DPDP Act you must comply with Applicable Law when " +
          "exercising your rights — in particular you must not impersonate another person, " +
          "suppress material information, or register a false or frivolous grievance.",
      },
    ],
  },
  {
    n: 12,
    title: "Children",
    blocks: [
      {
        kind: "p",
        text:
          "12.1 The Services are for individuals aged 18 or over. Under the DPDP Act a " +
          "person under 18 is a child, and processing a child's Personal Data requires " +
          "verifiable parental consent (section 9). We do not offer the Services to children.",
      },
      {
        kind: "p",
        text:
          "12.2 Date of birth is required during onboarding. If it shows you are under 18, " +
          "no account is created. If you believe someone under 18 holds an account, contact " +
          "us under Clause 16 and we will delete it.",
      },
      {
        kind: "p",
        text:
          "12.3 We do not track, behaviourally monitor or serve targeted advertising to any " +
          "user, of any age.",
      },
    ],
  },
  {
    n: 13,
    title: "Personal Data Breach",
    blocks: [
      {
        kind: "p",
        text:
          "13.1 If a Personal Data Breach occurs we will notify the Board and each affected " +
          "Data Principal in the form, manner and time the DPDP Act prescribes, and take " +
          "prompt steps to contain and remedy it.",
      },
    ],
  },
  {
    n: 14,
    title: "Grievance redressal",
    blocks: [
      {
        kind: "p",
        text:
          "14.1 **Grievance Officer** — Name: Sara Sharma · Designation: Lead Engineer · " +
          `Email: ${CONTACT_EMAIL} · Postal address: Ease Office, Third Floor, B-6/B, ` +
          "Vijay Nagar, Delhi.",
      },
      {
        kind: "p",
        text:
          "14.2 We acknowledge a grievance within 48 hours and resolve it within 30 days of " +
          "receipt.",
      },
      {
        kind: "p",
        text:
          "14.3 If you are not satisfied you may complain to the Board. Under section 13(3) " +
          "of the DPDP Act you must first exhaust the process in this Clause 14. Nothing " +
          "here affects your rights under the Consumer Protection Act, 2019.",
      },
    ],
  },
  {
    n: 15,
    title: "Changes",
    blocks: [
      {
        kind: "p",
        text:
          '15.1 We may update this Privacy Policy. For a material change we will update the ' +
          '"last updated" date and notify you in the App before it takes effect. If a change ' +
          "introduces a new purpose, or a materially different way of processing Health " +
          "Data, we will ask for fresh Consent rather than assume it.",
      },
    ],
  },
  {
    n: 16,
    title: "Contact",
    blocks: [
      {
        kind: "p",
        text:
          `16.1 Privacy enquiries, requests and grievances: ${CONTACT_EMAIL}, addressed to ` +
          "Sara Sharma. Postal address: Ease Office, Third Floor, B-6/B, Vijay Nagar, Delhi.",
      },
    ],
  },
  {
    n: 17,
    title: "European Economic Area, United Kingdom and Switzerland",
    blocks: [
      {
        kind: "p",
        text:
          "17.1 This Clause applies if you are in the EEA, the UK or Switzerland, and " +
          "prevails over any conflicting provision elsewhere in this Privacy Policy. " +
          '"GDPR" means Regulation (EU) 2016/679 and, for the UK, the UK GDPR and the ' +
          "Data Protection Act 2018.",
      },
      {
        kind: "p",
        text:
          "17.2 **Controller.** Charvaya Private Limited (Clause 1.1) is the controller " +
          `of your Personal Data. Our contact point for data protection is ${CONTACT_EMAIL}.`,
      },
      { kind: "p", text: "17.3 **Legal bases.** We rely on:" },
      {
        kind: "list",
        items: [
          "**Article 6(1)(a) — consent** for account data, calendar data and progress data; and",
          "**Article 9(2)(a) — explicit consent** for Health Data, which is special category " +
            "data. You give it by the clear affirmative action described in Clause 6.1, having " +
            "first been told what is collected and why.",
        ],
      },
      { kind: "p", text: "We do not rely on legitimate interests for any processing described here." },
      {
        kind: "p",
        text:
          "17.4 **Withdrawing consent.** You may withdraw at any time under Clause 6.2. " +
          "Withdrawal does not affect the lawfulness of processing before it. Because Ease " +
          "cannot function without account data and Health Data, withdrawal closes your " +
          "account and erases your Personal Data under Clause 10.",
      },
      {
        kind: "p",
        text:
          "17.5 **Your rights.** In addition to Clause 11 you have the right to request " +
          "access to, rectification of, erasure of, or restriction of processing of your " +
          "Personal Data; to object to processing; and to receive the Personal Data you gave " +
          "us in a structured, commonly used, machine-readable format and have it transmitted " +
          `to another controller (portability). Exercise any of these at ${CONTACT_EMAIL}. We ` +
          "respond within one month, extendable by two further months for complex requests, " +
          "and will tell you if we extend.",
      },
      {
        kind: "p",
        text:
          "17.6 **Complaints.** You may lodge a complaint with the supervisory authority in " +
          "your country of residence, place of work or the place of the alleged infringement. " +
          "In the UK this is the Information Commissioner's Office. Exhausting Clause 14 " +
          "first is not a precondition to this right.",
      },
      {
        kind: "p",
        text:
          "17.7 **International transfers.** Your Personal Data is stored in Seoul, " +
          "Republic of Korea (Clause 8.1). The European Commission adopted an adequacy " +
          "decision for the Republic of Korea on 17 December 2021, and the United Kingdom " +
          "has adopted equivalent adequacy regulations. Transfers there are therefore made " +
          "under Article 45 and require no additional safeguard or derogation. Should that " +
          "adequacy decision be amended, suspended or withdrawn, or should we move the data " +
          "to a country without adequacy, we will put an Article 46 safeguard in place, or " +
          "obtain your explicit consent under Article 49(1)(a), before the transfer continues.",
      },
      {
        kind: "p",
        text:
          "17.8 **Personal Data Breach.** In addition to Clause 13, we will notify the " +
          "competent supervisory authority within 72 hours of becoming aware of a breach " +
          "where Article 33 requires it, and will inform you without undue delay where the " +
          "breach is likely to result in a high risk to your rights and freedoms.",
      },
      {
        kind: "p",
        text:
          "17.9 **Automated decision-making.** We do not carry out decision-making based " +
          "solely on automated processing, including profiling, that produces legal effects " +
          "concerning you or similarly significantly affects you. The pattern analysis " +
          "described in Clause 4.4 runs on your device and produces observations for you to " +
          "read, not decisions about you.",
      },
      {
        kind: "p",
        text:
          "17.10 **Retention.** We keep your Personal Data only while your account is open, " +
          "and erase it on deletion or withdrawal as set out in Clause 10.",
      },
    ],
  },
];
