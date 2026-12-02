/**
 * The privacy policy, as data.
 *
 * GENERATED — do not edit by hand.
 *
 *   python3 scripts/import-advocate-policy.py <path-to.docx>
 *
 * The advocate's Word document is the authority. This file and
 * `docs/legal/privacy-policy-final.md` are both generated from it, and the
 * website embed is generated from the markdown, so the document, the site
 * and the binary cannot drift apart. Edit the .docx, then re-run.
 *
 * It ships inside the app rather than being fetched, because a policy you
 * can only read online is unreadable offline and breaks when the site moves
 * — and App Review Guideline 5.1.1(i) wants it reachable inside the app.
 */

/** A paragraph may carry **bold** runs; nothing else is marked up. */
export type Block =
  | { kind: "p"; text: string }
  | { kind: "list"; items: string[] }
  /** Term-and-body pairs. Replaces the document's tables, which a phone
   *  cannot render without horizontal scrolling. */
  | { kind: "defs"; items: { term: string; body: string }[] };

export type Clause = { n: number; title: string; blocks: Block[] };

export const EFFECTIVE_DATE = "13 April 2026";
export const LAST_UPDATED = "2 December 2026";

export const POLICY_URL = "https://easewellness.org/privacy-policy";

/**
 * The version of the notice a person agreed to.
 *
 * DPDP section 6 requires consent to be specific and informed, which means a
 * record of *what* was agreed, not merely that something was. Tied to the
 * policy date so the two cannot drift: change the document's "last updated"
 * for a substantive edit and stored consent no longer matches, which is the
 * signal that fresh consent is needed.
 */
export const CONSENT_VERSION = LAST_UPDATED;

/**
 * The privacy contact, read from Clause 16 of the document rather than
 * typed here. It was hardcoded once and drifted: the onboarding notice
 * showed an address the policy did not mention anywhere, which is how a
 * grievance goes to a mailbox nobody reads.
 */
export const CONTACT_EMAIL = "support@easewellness.org";

export const SUMMARY = "Ease keeps your cycle and health logs in your own account, with its primary database hosted in the Republic of Korea. Other users cannot see them, and our personnel do not access them except in the limited cases set out in Clause 7.3. We do not sell your Personal Data, and we do not use it for advertising. Service providers, including some outside India, may receive limited data needed for their functions, as further described in Clause 8. You can withdraw your Consent and request account deletion through the App or the contact in Clause 16. Deletion is subject to the limited legal-retention and backup arrangements in Clause 10. Uninstalling the App does not delete your server account.";

export const PRIVACY_POLICY: Clause[] = [
  {
    n: 1,
    title: "Who We Are",
    blocks: [
      { kind: "p", text: "1.1 This Privacy Policy is issued by Charvaya Private Limited, a company incorporated under the Companies Act, 2013, having its registered office at Org letters, banarasidas estate, New Delhi and corporate identity number U62011DC2026PTC476771 (the \"Company\", \"we\", \"us\" or \"our\"). The Company owns and operates the App and the Services." },
      { kind: "p", text: "1.2 For the purposes of the DPDP Act, the Company is the Data Fiduciary for the Personal Data described in this Privacy Policy, and you are the Data Principal." },
      { kind: "p", text: "1.3 This Privacy Policy forms part of, and is incorporated by reference into, the Ease Terms of Use (the \u201cTerms\u201d). Reading this Privacy Policy or accepting the Terms does not itself constitute Consent to processing. This Privacy Policy, together with the separate notices shown when we request Consent, explains our processing practices and, when applicable, provides the information required by section 5 of the DPDP Act. If the Terms conflict with this Privacy Policy on Personal Data processing, this Privacy Policy prevails, subject always to Applicable Law." },
      { kind: "p", text: "1.4 Applicable framework and commencement: References to statutory duties and rights under the DPDP Act apply as legal requirements only as and when the relevant provisions come into force and apply to the processing concerned. Until then, we comply with the Information Technology Act, 2000 and the Information Technology (Reasonable security practices and procedures and sensitive personal data or information) Rules, 2011, to the extent applicable and in force. The operational commitments expressly made in this Privacy Policy apply from its effective date, except where expressly linked to statutory commencement. Nothing in this Privacy Policy represents that a statutory complaint procedure is available before its commencement." },
    ],
  },
  {
    n: 2,
    title: "Definitions and Interpretation",
    blocks: [
      { kind: "p", text: "2.1 In this Privacy Policy, unless the context requires otherwise:" },
      { kind: "p", text: "2.1.1 \"App\" means the Ease mobile application for iOS and Android, including any updates to it;" },
      { kind: "p", text: "2.1.2 \u201cApplicable Law\u201d means all laws, rules, regulations and binding directions in force in India from time to time that apply to the Company, the App or the Services, including the DPDP Act, the Information Technology Act, 2000, the rules referred to in Clause 1.4 and applicable directions of the Indian Computer Emergency Response Team (CERT-In);" },
      { kind: "p", text: "2.1.3 \"Board\" means the Data Protection Board of India established under the DPDP Act;" },
      { kind: "p", text: "2.1.4 \"Consent\" has the meaning given to it in Clause 6.1;" },
      { kind: "p", text: "2.1.5 \"DPDP Act\" means the Digital Personal Data Protection Act, 2023 and the Digital Personal Data Protection Rules, 2025, and any other regulations, each as amended or notified from time to time;" },
      { kind: "p", text: "2.1.6 \"Data Fiduciary\", \"Data Principal\", \"Data Processor\", \"Personal Data\" and \"Personal Data Breach\" have the meanings given to them in the DPDP Act;" },
      { kind: "p", text: "2.1.7 \"Grievance Officer\" means the person designated in Clause 14.1;" },
      { kind: "p", text: "2.1.8 \u201cHealth Data\u201d means Personal Data about your menstrual cycle, symptoms, physical or mental wellbeing, sleep, nutrition, exercise or lifestyle, including the data listed in Clause 4.2.2 and any identifiable health-related inferences generated from it. The DPDP Act does not create a separate category for health data. Health information may constitute sensitive personal data or information under the rules referred to in Clause 1.4 while those rules apply. We apply the additional safeguards in Clause 7;" },
      { kind: "p", text: "2.1.9 \"Platform Provider\" means Apple Inc. or Google LLC, together with their respective affiliates, as the operator of the app store from which you obtained the App or as the provider of a sign-in or calendar service you choose to use;" },
      { kind: "p", text: "2.1.10 \"Premium Subscription\" has the meaning given to it in clause 6.2 of the Terms;" },
      { kind: "p", text: "2.1.11 \"Services\" means the App, the website at easewellness.org and all related features, content and support that the Company provides; and" },
      { kind: "p", text: "2.1.12 \"User\", \"you\" or \"your\" means an individual who creates an account on, or otherwise uses, the Services." },
      { kind: "p", text: "2.2 Headings are for convenience only. The words \"including\" and \"in particular\" are illustrative and do not limit the words before them. A reference to a Clause is to a clause of this Privacy Policy, and a reference to a \"clause of the Terms\" is to a clause of the Terms. A reference to a statute includes the rules made under it, as amended or re-enacted." },
    ],
  },
  {
    n: 3,
    title: "Scope",
    blocks: [
      { kind: "p", text: "3.1 This Privacy Policy applies to Personal Data that the Company processes in connection with the Services, including account registration, use of the App or website, and support communications. Independent services operated by Platform Providers or other third parties are governed by their own privacy policies for processing they determine independently. This exclusion does not apply to Data Processors acting on our behalf or relieve us of responsibility for our own processing or disclosures." },
      { kind: "p", text: "3.2 The Services are offered in India only. If we make them available in any other territory, we will publish an updated policy for that territory before doing so." },
    ],
  },
  {
    n: 4,
    title: "Personal Data We Collect",
    blocks: [
      { kind: "p", text: "4.1 We collect only the Personal Data you give us, that an integration you authorize provides, or that is generated when you use the Services, as itemized in Clause 4.2. The App contains no advertising software development kit, no analytics software development kit and no tracking pixel. It does not access your device\u2019s location services, contacts, photos, or microphone or camera input. Calendar event locations that you authorize us to import are covered by Clause 4.2.3, not device location tracking. It does not read from or write to Apple Health, Google Fit or other fitness and health tracking/monitoring services." },
      { kind: "p", text: "4.2 We process the following categories of Personal Data:" },
      { kind: "p", text: "4.2.1 Account data: your email address; your name, if you give it; your date of birth, which is mandatory and is used to confirm that you are 18 or over (see Clause 12); and a randomly generated account identifier. If you sign in with Apple or Google, we receive only the identity token the Platform Provider issues. This contains your email address (or Apple's private relay address, if you choose to hide yours) and your name, where provided. We never receive your Apple or Google password." },
      { kind: "p", text: "4.2.2 Health Data: bleeding days and flow; symptoms and their severity; typical cycle length, period length and last period start date; energy, mood, stress, sleep and water entries; movement and exercise entries; meals and their nutritional breakdown; free-text notes; and the focus areas and baseline symptoms you select during onboarding." },
      { kind: "p", text: "4.2.3 Calendar data (optional): if, and only if, you connect Google Calendar, we have read-only access to your upcoming events. We store the title, date, times, location and notes of each event, together with its Google event identifier. We never write to, change or delete anything in your Google Calendar. Access is limited to the minimum permissions necessary to display the calendar feature you choose. Signing in with Google does not itself authorize Calendar access. Events may contain information about other people or sensitive matters; connect only calendars you are authorized to share." },
      { kind: "p", text: "4.2.4 Subscription data: your plan, subscription status, start date and expiry date. Payment is processed entirely by the Platform Provider, and we never receive your card or other payment instrument details." },
      { kind: "p", text: "4.2.5 Support data: the content of any email or other correspondence you send us, any attachments you choose to include, and our replies. Please do not send passwords, payment credentials or unrelated Health Data. If a request requires access to your Health Data, the restrictions in Clause 7.3 apply." },
      { kind: "p", text: "4.2.6 Technical, security and consent records: we may retain records needed to document your privacy choices, respond to requests and meet applicable security and recordkeeping obligations." },
      { kind: "p", text: "4.3 On-device analysis. The App identifies patterns in what you log (for example, whether short nights coincide with heavier symptoms). This analysis runs on your device. The results are shown to you and are not transmitted to us or stored on our servers. They are not used for advertising profiles or decisions that produce legal or similarly significant effects. These results may reveal information about your health even if they are inferred rather than entered directly." },
      { kind: "p", text: "4.4 Website cookies and similar technologies. The App\u2019s SDK statements do not establish what the website or its hosting providers collect. We will not introduce nonessential tracking without explaining it and obtaining Consent where required. You may control cookies through your browser; blocking essential storage may affect the relevant website function." },
      { kind: "p", text: "4.5 Your choices and third-party information. You may choose which optional health entries and integrations to use. A feature may not function or may provide less useful results without the information necessary for it, but declining an optional feature will not prevent access to unrelated functions. Do not enter another person\u2019s Personal Data in notes or support communications unless you are lawfully authorized to do so. Where Calendar imports include third-party information, we limit its use to the selected feature." },
    ],
  },
  {
    n: 5,
    title: "Purposes of Processing",
    blocks: [
      { kind: "p", text: "5.1 We process each category of Personal Data only for the purposes set out below:" },
      {
        kind: "defs",
        items: [
          { term: "Account data", body: "Purpose: Creating and securing your account; letting you sign in on another device; confirming you are 18 or over; communicating with you about the Services \u00b7 Basis: Consent" },
          { term: "Health Data", body: "Purpose: Showing where you are in your cycle; displaying your history; enabling on-device pattern analysis; tailoring the general guidance you see \u00b7 Basis: Consent" },
          { term: "Calendar data", body: "Purpose: Displaying your events alongside your cycle phases \u00b7 Basis: Separate Consent, given when you connect Google Calendar" },
          { term: "Subscription data", body: "Purpose: Confirming your entitlement to the Premium Subscription \u00b7 Basis: Consent;  or performing the Terms in relation to Clause 5.2, only where applicable" },
          { term: "Support data", body: "Purpose: Responding to your queries, requests and grievances \u00b7 Basis: Consent; or compliance with Applicable Law only to the extent authorized, as stated further in Clause 5.2" },
          { term: "Technical, security and consent records (Clause 4.2.6)", body: "Purpose: Securing the Services; detecting and investigating unauthorized access; recording Consent; handling rights requests and grievances; meeting mandatory recordkeeping duties \u00b7 Basis: Consent where required; processing required or authorized by Applicable Law only as described in Clause 5.2" },
        ],
      },
      { kind: "p", text: "5.2 We may process Personal Data without Consent only to the extent a specific provision of Applicable Law requires or authorizes that processing and its conditions are met. When the relevant DPDP provisions apply, this may include the particular legitimate uses in section 7, such as disclosures legally required to the State or compliance with a qualifying court order. We do not rely on a general commercial \u201clegitimate interest\u201d or performance of the Terms as an independent ground under the DPDP Act. Any legal-rights or incident-related processing must be necessary, proportionate to its lawful purpose and consistent with applicable safeguards." },
      { kind: "p", text: "5.3 We do not use Personal Data to profile you for advertising. We do not make automated decisions that produce legal or similarly significant effects for you, and we do not use your Personal Data to train machine-learning models. We do not permit our Data Processors to use your Personal Data for their own advertising, research or model training. This Privacy Policy does not authorize sharing Health Data for independent research, selling datasets, or introducing cloud-based AI processing. Any proposed new processing must undergo review, be transparently explained and obtain fresh, separate Consent where required before it begins." },
    ],
  },
  {
    n: 6,
    title: "Consent and Withdrawal of Consent",
    blocks: [
      { kind: "p", text: "6.1 How Consent is given. During onboarding, before any Health Data is collected, the App shows you a separate, clear and independently understandable itemized notice explaining the Personal Data, specific purposes, the Services enabled and how to withdraw Consent, exercise rights and make a complaint when that statutory route is available. You give your consent (\u201cConsent\u201d) by a clear affirmative action on that screen. Consent must be free, specific, informed, unconditional and unambiguous and limited to data necessary for the specified purpose. This is separate from your acceptance of the Terms. Consent to calendar data is requested separately when you connect Google Calendar. Silence, inactivity, a preselected box or continued use alone is not Consent. We record the notice version, choices and time of Consent." },
      { kind: "p", text: "6.2 Withdrawing Consent. You may withdraw your Consent at any time, with ease comparable to that with which you gave it, including through the following controls or the privacy contact in Clause 16:" },
      { kind: "p", text: "6.2.1 calendar data: by disconnecting Google Calendar in Settings. This withdraws your Consent to the processing of calendar data, ends our access, and deletes previously imported events from our servers. You may also revoke authorization through your Google Account\u2019s connected-app controls. Disconnecting does not delete the original events held by Google or close your Ease account. We cease further retrieval and revoke or disable the relevant tokens, and erase imported copies in accordance with Clause 10, subject to legally required retention; and" },
      { kind: "p", text: "6.2.2 all other Personal Data: by selecting Settings \u2192 Delete my account in the App, or by writing to the privacy contact in Clause 16. Withdrawing Consent to processing necessary for the core account and cycle-tracking service will result in closure of your account and erasure in accordance with Clause 10. Withdrawal relating only to an optional feature affects that feature, not unrelated functions. Deleting your account under clause 5.3 of the Terms also withdraws your Consent. You need not uninstall the App or cancel a paid subscription before requesting erasure." },
      { kind: "p", text: "6.3 Withdrawal does not affect the lawfulness of processing carried out before it. After withdrawal, we stop processing the relevant Personal Data, and cause our Data Processors to stop processing it, within a reasonable time, except where Applicable Law requires retention or expressly authorizes specific continued processing as described in Clauses 5.2, 9.4 and 10.3. Such data is restricted to the applicable lawful purpose, not reused for ordinary service features." },
      { kind: "p", text: "6.4 Accessible and updated notices. When required under the DPDP Act, we provide the notice and Consent request in English. For processing based on Consent given before the relevant DPDP provisions commence, we provide the required notice as soon as reasonably practicable after commencement and obtain fresh Consent where the law or a new purpose requires it. If and where applicable, you may manage Consent through a \u2018consent manager\u2019 registered with the Board." },
    ],
  },
  {
    n: 7,
    title: "Safeguards for Health Data",
    blocks: [
      { kind: "p", text: "7.1 We do not use Health Data for advertising or marketing, and we do not allow anyone else to do so." },
      { kind: "p", text: "7.2 We do not disclose Health Data to any insurer, employer, data broker or advertiser." },
      { kind: "p", text: "7.3 Access to Health Data within the Company is restricted to a limited number of authorised personnel who are bound by confidentiality obligations. We do not access your Health Data except: (a) to resolve a support issue that you have raised and for which you have given permission; (b) where Applicable Law or a lawful order requires it; or (c) to the extent strictly necessary to investigate or remedy a security incident." },
      { kind: "p", text: "7.4 Other Users cannot access your Health Data. This restriction is enforced by row-level security within the database itself, not only by application code." },
      { kind: "p", text: "7.5 We collect and keep only the Health Data necessary for the Services you choose, subject to any mandatory retention under Clause 10.3. We take reasonable steps to keep Personal Data complete, accurate and consistent where it is used to make a decision affecting you or disclosed to another Data Fiduciary. You may correct your entries or contact us under Clause 11." },
      { kind: "p", text: "7.6 Identifiability and sharing controls. A random account identifier, masking, encryption or removal of a name does not by itself make Health Data anonymous if you can still be identified from it. We continue to protect such data as Personal Data. Your account does not give a partner, family member, employer or another User access to your logs. Any future partner-sharing or research feature will require a separate explanation and appropriate user controls and Consent before activation; it is not authorized by this Privacy Policy." },
      { kind: "p", text: "7.7 Support and communications. Human access to Health Data is limited to the cases in Clause 7.3 and to what is necessary for that case. Service communications are not permission to include health details in marketing messages or notification previews. If you enable reminders or notifications, review your device\u2019s lock-screen and notification settings because others with access to your device may see them." },
    ],
  },
  {
    n: 8,
    title: "Storage, Security, Data Processors and Transfers outside India",
    blocks: [
      { kind: "p", text: "8.1 Storage. Your account data, Health Data, calendar data and subscription data are stored in a managed PostgreSQL database operated for us by Supabase, hosted in Seoul, Republic of Korea  (AWS ap-northeast-2). A copy of your data is also stored on your device, so that the App works offline. Hosting in the Republic of Korea does not mean that all support, authentication, metadata, backups or sub-processor access occurs only in India; any such processing is described in Clause 8.3 and comply with Clause 8.4." },
      { kind: "p", text: "8.2 Security. We maintain reasonable technical and organizational safeguards appropriate to the nature of the Personal Data and the risks of processing. These include row-level security on every database table, encryption in transit using TLS, encryption at rest, and restriction of server-side privileges to operations such as account deletion. We apply access controls, confidentiality obligations, incident response and processor safeguards appropriate to the risks and as required by Applicable Law. No system is completely secure; this does not limit our legal responsibilities." },
      { kind: "p", text: "8.3 Recipients. For routine service operations we share Personal Data only with the recipients described below, limited to the data necessary for their stated functions. Exceptional disclosures are addressed separately in Clause 9." },
      {
        kind: "defs",
        items: [
          { term: "Supabase", body: "Data received: Account data, Health Data, calendar data and subscription data described in Clauses 4.2.1\u20134.2.4; technical and consent records only to the extent actually hosted, following confirmation under Clause 4.2.6 \u00b7 Role: Data Processor: database and authentication hosting \u00b7 Location: Seoul, Republic of Korea" },
          { term: "RevenueCat, Inc.", body: "Data received: Account identifier; subscription status \u00b7 Role: Data Processor: subscription management \u00b7 Location: United States of America" },
          { term: "Apple / Google (payment)", body: "Data received: Payment details; purchase record \u00b7 Role: Independent Data Fiduciary under its own policy \u00b7 Location: Outside India" },
          { term: "Apple / Google (sign-in)", body: "Data received: Authentication requests and related technical data; the Platform Provider supplies an identity token to Ease. \u00b7 Role: Independent Data Fiduciary under its own policy \u00b7 Location: Outside India" },
          { term: "Google Calendar", body: "Data received: None; read-only access \u00b7 Role: Source of calendar data only \u00b7 Location: Not applicable" },
        ],
      },
      { kind: "p", text: "8.4 Transfers outside India. Some Personal Data is processed outside India, including by RevenueCat in the United States and by Platform Providers, as described in Clause 8.3. While rule 7 of the rules referred to in Clause 1.4 applies, transfers must ensure the same level of protection required by those rules and be necessary for performance of the lawful contract with you or made with your consent. As and when applicable, we also comply with section 16 of the DPDP Act, rule 15 of the Digital Personal Data Protection Rules, 2025, relevant Government notifications and orders, and any stricter transfer or localization requirement. Consent alone does not override a legal restriction. We do not transfer data in breach of those requirements. You may contact us under Clause 16 for information about the safeguards relevant to your data." },
      { kind: "p", text: "8.5 We engage Data Processors only under a valid contract that limits processing to our documented instructions and authorized purposes and requires confidentiality, reasonable security safeguards, incident assistance, rights-request assistance and deletion or return when processing ends, subject to Applicable Law. Sub-processors must be subject to appropriate authorization and equivalent relevant obligations. Data Processors may not sell the data or use it for their own advertising or model training. We remain responsible for processing undertaken on our behalf and review providers and access as appropriate to the risks." },
      { kind: "p", text: "8.6 Google API Limited Use. Our use and transfer of information received from Google APIs adheres to the Google API Services User Data Policy (https://developers.google.com/terms/api-services-user-data-policy), including its Limited Use requirements, and the applicable Google Workspace user data and developer policy (https://developers.google.com/workspace/workspace-api-user-data-developer-policy). We use imported Calendar information only for the visible calendar feature you authorize, not for advertising, sale, credit decisions or general-purpose model training. Human access is restricted to your specific affirmative permission, necessary security purposes or compliance with law. Any transfer of Google API data in a merger, acquisition or asset sale requires your explicit prior Consent, in addition to other applicable requirements. You can revoke access as outlined in Clause 6.2.1." },
      { kind: "p", text: "8.7 Protecting your device. Use your device\u2019s screen lock, keep the App and operating system updated, protect your sign-in credentials and avoid sharing an unlocked device. A person with access to your device, screenshots, exported files or device backups may see information outside the App\u2019s access controls. Contact us under Clause 16 if you suspect unauthorized account access. These precautions do not reduce our responsibilities under Applicable Law." },
    ],
  },
  {
    n: 9,
    title: "Disclosure",
    blocks: [
      { kind: "p", text: "9.1 We do not sell, rent or trade your Personal Data, including Health Data and calendar data, or exchange it for advertising services. We do not share it with advertising networks or data brokers for their own purposes. Disclosures to service providers are limited to the functions and safeguards described in Clause 8, not independent commercialization." },
      { kind: "p", text: "9.2 We may disclose Personal Data where Applicable Law, a court or a competent authority requires it. We assess the legal authority and scope of a demand, seek clarification or narrowing where appropriate and lawful, and disclose only what the law requires. Where we lawfully can, we will tell you before disclosure; if notice is temporarily prohibited, we will consider notice once that restriction ends. We do not provide voluntary unrestricted access to Health Data merely because it is requested. This Clause does not promise that we can resist every valid demand." },
      { kind: "p", text: "9.3 If the Company undergoes a merger, acquisition, restructuring or transfer of all or part of its business, Personal Data may be transferred to the successor only on a lawful basis and subject to applicable confidentiality, security and purpose limitations. We use aggregate or nonidentifying information for transaction evaluation where practicable and do not make identifiable Health Data generally available to prospective investors or bidders. The successor must honor this Privacy Policy unless a lawful change is notified under Clause 15 and any required fresh Consent is obtained. We will notify you before your Personal Data becomes subject to a different privacy policy. Google API data remains subject to the explicit prior Consent requirement in Clause 8.6." },
      { kind: "p", text: "9.4 Professional advice and legal claims. Where necessary and permitted by Applicable Law, limited Personal Data may be disclosed to professional advisers bound by confidentiality, or processed to establish, exercise or defend a legal right or claim. This does not authorize unrelated commercial reuse, routine disclosure of Health Data or bypassing the restrictions in Clause 8.6. We minimize identifiable information and use redacted material where reasonably sufficient." },
    ],
  },
  {
    n: 10,
    title: "Retention and Erasure",
    blocks: [
      { kind: "p", text: "10.1 We retain Personal Data only for as long as needed for the specific purposes for which it was collected or as required by Applicable Law, whichever requires retention in the circumstances. Keeping an account open does not by itself justify keeping every category indefinitely. Your cycle history is retained while needed to provide the history feature you choose, subject to deletion requests and the legal-retention requirements below. We erase your Personal Data when you delete your account or withdraw Consent, as set out below." },
      { kind: "p", text: "10.2 Subject to Clause 10.3, when you delete your account (see clause 5.3 of the Terms) or withdraw Consent to the core processing under Clause 6.2.2, the following deletion arrangements apply:" },
      { kind: "p", text: "10.2.1 we disable the account and erase account data, Health Data, calendar data, subscription data and the authentication record from live systems without undue delay, except for data that must be retained under Clause 10.3. Restricted legal-retention copies and backups are not available for ordinary service use. We confirm completion or explain any legal restriction, its basis and expected duration to the extent lawfully permitted;" },
      { kind: "p", text: "10.2.2 we instruct RevenueCat to delete the records it holds about you and require other relevant Data Processors to erase data processed on our behalf, subject to their lawful retention obligations. We revoke or disable linked authorization tokens where applicable and take reasonable steps to verify completion;" },
      { kind: "p", text: "10.2.3 the copy stored on your device is removed when the account is deleted from that device. Local deletion on other or offline devices depends on the implemented synchronization and device controls. Uninstalling generally removes the App\u2019s local storage but does not itself delete your server account. Copies in device or operating-system backups, screenshots or files you saved separately may remain under your control or that of the relevant provider;" },
      { kind: "p", text: "10.2.4 support correspondence is retained for up to 12 months from the date of the last correspondence, and is then deleted, unless earlier deletion is appropriate because its purpose has ended or further retention is required under Clause 10.3;" },
      { kind: "p", text: "10.2.5 subject to Clause 10.3, deleted data may remain in encrypted database backups for up to 750 days, after which it is overwritten or securely erased. Backup copies are access-restricted and not used for ordinary processing. If a backup is restored for disaster recovery, we reapply outstanding deletion requests before returning the restored data to ordinary service use; and" },
      { kind: "p", text: "10.2.6 purchase records held by a Platform Provider are retained by it under its own policy." },
      { kind: "p", text: "10.3 Mandatory retention. We retain only the data and records required by Applicable Law, restrict them to the legally required purposes and erase them when the obligation ends. Where applicable, CERT-In directions require ICT system logs to be kept securely in India for a rolling 180 days. As and when applicable, rule 6(1)(e) of the Digital Personal Data Protection Rules, 2025 requires the specified security logs and Personal Data to be retained for one year, unless another period is legally required. Separately, rule 8(3) requires retention of Personal Data, associated traffic data and other processing logs for at least one year from the processing date for the Seventh Schedule purposes, followed by erasure unless further retention is legally required. These requirements may delay complete erasure after account deletion or Consent withdrawal; they do not authorize continued advertising, personalization or model training." },
      { kind: "p", text: "10.4 Deletion routes and subscriptions. You may initiate account deletion through Settings \u2192 Delete my account or contact us under Clause 16 if you cannot access the App.  Account deletion and uninstalling are separate from cancelling an auto-renewing Premium Subscription. Manage cancellation through the relevant Platform Provider; we do not require cancellation as a condition to accepting a deletion request. Deletion does not require the Platform Provider to erase records it lawfully holds independently." },
    ],
  },
  {
    n: 11,
    title: "Your Rights and Duties",
    blocks: [
      { kind: "p", text: "11.1 Subject to Applicable Law and Clause 1.4, you may exercise the following rights and choices through the routes below. Statutory entitlements under the DPDP Act arise when the relevant provisions commence; until then, the corresponding choices expressly offered here are our service commitments:" },
      { kind: "p", text: "11.1.1 obtain a summary of the Personal Data we process about you, our processing activities, and the identities of the Data Fiduciaries and Data Processors with whom it has been shared, together with a description of the data shared, subject to any applicable statutory exception;" },
      { kind: "p", text: "11.1.2 have your Personal Data corrected, completed, updated or erased (section 12). Most Personal Data can be edited directly in the App, and erasure is available at Settings \u2192 Delete my account;" },
      { kind: "p", text: "11.1.3 withdraw your Consent, as described in Clause 6;" },
      { kind: "p", text: "11.1.4 have your grievances redressed, as described in Clause 14 (section 13); and" },
      { kind: "p", text: "11.1.5 nominate another individual, or one or more individuals where Applicable Law permits, to exercise your rights if you die or become incapacitated, by writing to the privacy contact in Clause 16 with your account identifier, the nominee\u2019s name and contact details and the scope of nomination. You may amend or revoke the nomination through the same route. We verify the requester\u2019s identity, nomination and evidence of the triggering event before providing access; nomination does not give the nominee access during your lifetime while you remain capable." },
      { kind: "p", text: "11.2 You may exercise these rights or choices using the relevant App feature or by writing to the privacy contact in Clause 16. Provide your registered email address or account identifier and describe the request; do not send your password or unnecessary identity documents. We use proportionate verification, including verification of an authorized representative where relevant. We respond within 30 days of receipt or any shorter legally required period. Verification does not automatically restart a statutory deadline. If we cannot fully fulfill a request, we explain the reason, legal basis and grievance route to the extent lawfully permitted. We do not penalize you for exercising a privacy right, although a feature may cease where its necessary processing is withdrawn." },
      { kind: "p", text: "11.3 Where section 15 of the DPDP Act applies, you must comply with its duties, including not impersonating another person, not suppressing material information when providing data for a State-issued document or identifier, not registering a false or frivolous grievance or complaint, and providing verifiably authentic information when exercising correction or erasure rights. These duties do not waive your rights or our obligations." },
      { kind: "p", text: "11.4 Copies and restriction requests. You may request an accessible copy of your account and logged Health Data and ask us to restrict disputed processing while a grievance is examined, to the extent available and lawful. These additional service choices are not a representation that the DPDP Act creates a general data-portability or objection right. Request any copy you want before deletion is completed because erased data cannot be recovered from ordinary service systems." },
    ],
  },
  {
    n: 12,
    title: "Children",
    blocks: [
      { kind: "p", text: "12.1 The Services are intended only for individuals aged 18 or over. The DPDP Act defines a child as a person under 18 and, when section 9 applies, requires verifiable parental or lawful-guardian consent for processing a child\u2019s Personal Data, subject to statutory exceptions. We do not offer the Services to children, and parental permission does not override this service age restriction." },
      { kind: "p", text: "12.2 Entering your date of birth is mandatory during onboarding. If the date entered shows that you are under 18, no account is created. We do not knowingly retain children\u2019s Personal Data for providing the Services. If we learn that a person under 18 holds an account, including through a report under Clause 16, we take prompt steps to restrict access, investigate proportionately and erase the data, subject only to mandatory legal retention. Age-screening information must not be reused for advertising." },
      { kind: "p", text: "12.3 We do not track Users across other companies\u2019 apps or websites, monitor them for advertising, or serve targeted advertising, whatever their age. The cycle tracking and on-device pattern analysis you choose within the App are described in Clauses 4 and 5." },
      { kind: "p", text: "12.4 Persons acting through a lawful guardian. Disability alone does not mean that a person cannot give Consent. Where Applicable Law requires Consent through a lawful guardian of a person with disability, we verify the guardian\u2019s lawful appointment and obtain verifiable Consent before the relevant processing. Contact the privacy contact in Clause 16 to arrange the applicable process." },
    ],
  },
  {
    n: 13,
    title: "Personal Data Breach",
    blocks: [
      { kind: "p", text: "13.1 If a Personal Data Breach occurs, we promptly investigate, contain and remedy it and make notifications required by Applicable Law. As and when the DPDP breach provisions apply, we notify each affected Data Principal and the Board without delay in the prescribed manner and provide the Board with the prescribed detailed information within 72 hours of becoming aware, unless the Board allows a longer period on a written request. An affected-user notice explains the nature, extent and timing of the breach, likely consequences, mitigation, steps you can take and a contact for questions. A general website announcement does not replace an individual notice where one is required." },
      { kind: "p", text: "13.2 Where CERT-In directions apply, we report the specified cyber incidents, including covered data breaches or leaks, to CERT-In within six hours of noticing the incident or it being brought to our notice. This obligation is separate from DPDP notifications. You may report a suspected security issue through the privacy contact in Clause 16; please avoid sending unnecessary Health Data in the report." },
    ],
  },
  {
    n: 14,
    title: "Grievance Redressal",
    blocks: [
      { kind: "p", text: "14.1 The Grievance Officer is: Name: Sara Sharma; Designation: CEO; Email: sarasharma@easewellness.org; Postal address: org letters, banarsidas lane, New Delhi." },
      { kind: "p", text: "14.2 We acknowledge your grievance within 48 hours of receipt and resolve it expeditiously, no later than the earlier of 30 days and one month from receipt, or any shorter period required by Applicable Law. Our response explains the outcome and any corrective action or reason for refusal, to the extent lawfully permitted. You may use the same contact to request reconsideration; doing so does not suspend a statutory deadline or remove a right of escalation." },
      { kind: "p", text: "14.3 When the relevant DPDP complaint provisions are in force and available, you may complain to the Board after exhausting the opportunity for grievance redressal under section 13 of the DPDP Act. We will make the then-current official complaint route available through our privacy contact and applicable notice. This statement does not suggest that the Board\u2019s substantive complaint jurisdiction commences merely because the Board has been established. Nothing in this Clause affects your rights under the Consumer Protection Act, 2019 or any other nonwaivable remedy under Applicable Law." },
    ],
  },
  {
    n: 15,
    title: "Changes to this Privacy Policy",
    blocks: [
      { kind: "p", text: "15.1 We may update this Privacy Policy to reflect lawful changes to the Services or our practices. We update the \u201clast updated\u201d date and, for material changes, notify you in the App or through your registered contact before the change takes effect. A new purpose, new data category or materially different processing of Health Data requires an updated notice and fresh Consent where required before processing begins. We do not treat continued use alone as Consent or retrospectively expand a purpose by changing this Privacy Policy. You may decline new optional processing and use the withdrawal and deletion routes in Clauses 6 and 10." },
      { kind: "p", text: "15.2 We keep prior versions available on request through Clause 16 and identify the version associated with recorded Consent. A change of Data Processor or processing location does not reduce our responsibility or permit a new purpose without the notice and Consent required by Applicable Law." },
    ],
  },
  {
    n: 16,
    title: "Contact",
    blocks: [
      { kind: "p", text: "16.1 Privacy enquiries and requests: support@easewellness.org. Grievances: the Grievance Officer at support@easewellness.org. Postal address: Charvaya , org letters, banarsidas lane, New Delhi." },
      { kind: "p", text: "16.2 The privacy contact in Clause 16.1 is authorized to answer questions about processing and assist with withdrawal, deletion, access, correction, nomination and grievances. We publish the contact details prominently in the App and on the website and include the relevant business contact information in responses to privacy-rights requests. Please identify your request using your registered email address or account identifier and do not disclose your password." },
    ],
  },
];
