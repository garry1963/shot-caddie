import Link from "next/link";

export function AboutPageContent() {
  return (
    <div className="min-h-screen bg-[#080e1a] text-[#e2e8f0] text-[17px] leading-[1.7]">
      <main className="max-w-[720px] mx-auto px-6 py-12">
        <nav aria-label="Main" className="text-[14px]">
          <Link
            href="/"
            className="text-[#4ade80] underline underline-offset-4 hover:text-[#86efac]"
          >
            Back to the calculator
          </Link>
        </nav>

        <p className="text-[#4ade80] text-[13px] font-bold tracking-[2px] mt-9">
          CADDIE WIZARD
        </p>

        <h1 className="text-[clamp(30px,7vw,44px)] leading-[1.15] tracking-[-1px] font-bold text-white mt-[30px] mb-5">
          Created by AddictTV.
        </h1>

        <p className="text-[#cbd5e1] my-3">
          <strong className="text-white">
            AddictTV is a streamer who created and developed Caddie Wizard.
          </strong>{" "}
          It is a browser-based shot adjustment calculator for PGA 2K25 players,
          currently available with temporarily free access.
        </p>

        <h2 className="text-[23px] font-bold text-white mt-8 mb-3">
          Where can I find AddictTV on YouTube?
        </h2>
        <p className="text-[#cbd5e1] my-3">
          You can{" "}
          <a
            href="https://www.youtube.com/channel/UCWaaKueVS_TzObQBjqlq3Bw"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#4ade80] underline underline-offset-4 hover:text-[#86efac]"
          >
            visit AddictTV on YouTube here
          </a>
          .
        </p>

        <h2 className="text-[23px] font-bold text-white mt-8 mb-3">
          What does Caddie Wizard do?
        </h2>
        <p className="text-[#cbd5e1] my-3">
          The calculator helps players work out wind and elevation adjustments,
          rough and sand penalties, and lateral aim. Players can enter their
          shot conditions and use their club setup to calculate adjustments.
        </p>

        <h2 className="text-[23px] font-bold text-white mt-8 mb-3">
          Is it free?
        </h2>
        <p className="text-[#cbd5e1] my-3">
          Caddie Wizard is temporarily free to use. AddictTV has not yet decided
          when to introduce paid access. Donations are optional and are not
          required to access the calculator during this free period.
        </p>

        <h2 className="text-[23px] font-bold text-white mt-8 mb-3">
          Where can I use it?
        </h2>
        <p className="text-[#cbd5e1] my-3">
          Open{" "}
          <Link
            href="/"
            className="text-[#4ade80] underline underline-offset-4 hover:text-[#86efac]"
          >
            Caddie Wizard
          </Link>{" "}
          in your browser on a phone, tablet or computer. It is a web app; no
          app-store download is required.
        </p>

        <footer className="border-t border-[#253247] mt-9 pt-5 text-[14px] text-[#cbd5e1]">
          Caddie Wizard · Created and developed by streamer AddictTV
        </footer>
      </main>
    </div>
  );
}

export function WebsitePrivacyContent() {
  return (
    <div className="min-h-screen bg-[#080e1a] text-[#e2e8f0] text-[16px] leading-[1.75]">
      <main className="max-w-[780px] mx-auto px-6 pt-7 pb-12 max-[420px]:px-[18px]">
        <nav aria-label="Main" className="text-[14px]">
          <Link
            href="/"
            className="text-[#4ade80] underline underline-offset-[3px] hover:text-[#86efac]"
          >
            Calculator
          </Link>{" "}
          ·{" "}
          <Link
            href="/privacy.html"
            className="text-[#4ade80] underline underline-offset-[3px] hover:text-[#86efac]"
          >
            Android App Privacy Policy
          </Link>
        </nav>

        <h1 className="text-[clamp(30px,7vw,44px)] leading-[1.15] font-bold text-white mt-5 mb-4">
          Website Privacy Policy
        </h1>
        <p className="text-[14px] text-[#cbd5e1] my-3">
          Last updated: October 17, 2026
        </p>
        <p className="text-[#cbd5e1] my-3">
          Caddie Wizard is a golf-game shot calculator created and developed by
          AddictTV. This policy covers the website, its browser-installed
          version (PWA), and related support and legacy access services. It does
          not cover the separate Google Play Android app; see the{" "}
          <Link
            href="/privacy.html"
            className="text-[#4ade80] underline underline-offset-[3px]"
          >
            Android App Privacy Policy
          </Link>
          .
        </p>

        <h2 className="text-[22px] leading-[1.35] font-bold text-white mt-[34px] mb-3">
          1. Calculator inputs and local settings
        </h2>
        <p className="text-[#cbd5e1] my-3">
          Shot calculations are performed on your device. The calculator does
          not upload your target distance, wind, elevation, lie inputs,
          calculated shot results, club distances, or locally named profiles to
          our backend as part of calculating a shot.
        </p>
        <p className="text-[#cbd5e1] my-3">
          Browser storage remembers club bags, distances and selections, profile
          names, active bags, Green Reader preferences, shot preferences, and
          dismissed help or update notices. These are local calculator profiles,
          not online accounts. The current free calculator does not require an
          account or payment, and Caddie Wizard does not automatically
          synchronize local settings between devices.
        </p>

        <h2 className="text-[22px] leading-[1.35] font-bold text-white mt-[34px] mb-3">
          2. Hosting, analytics and operational information
        </h2>
        <p className="text-[#cbd5e1] my-3">
          Your browser contacts our hosting infrastructure to load the website
          and check for updates. Caddie Wizard is hosted on Replit. Hosting
          providers receive request information, which can include IP address,
          browser or device information, requested URL, request time, and
          response or error information, for delivery, reliability,
          troubleshooting and security.
        </p>
        <p className="text-[#cbd5e1] my-3">
          Replit&apos;s project analytics provides traffic metrics such as
          visitors, page views, traffic sources, approximate countries, browsers
          and devices. See the{" "}
          <a
            href="https://replit.com/privacy"
            rel="noopener noreferrer"
            target="_blank"
            className="text-[#4ade80] underline underline-offset-[3px]"
          >
            Replit Privacy Policy
          </a>
          .
        </p>
        <p className="text-[#cbd5e1] my-3">
          The website uses Google Analytics 4 to measure usage, including page
          views and a <strong className="text-white">shot_calculated</strong>{" "}
          event when a shot recommendation is successfully completed. That event
          does not include your shot inputs, calculated values, club settings or
          profile names. Google receives usage and request information, which
          can include referring pages, browser and device information, and
          approximate location derived from an IP address. Analytics can use
          cookies to distinguish browsers and sessions. See{" "}
          <a
            href="https://support.google.com/analytics/answer/11397207"
            rel="noopener noreferrer"
            target="_blank"
            className="text-[#4ade80] underline underline-offset-[3px]"
          >
            Google&apos;s explanation of Analytics cookies
          </a>{" "}
          and the{" "}
          <a
            href="https://policies.google.com/privacy"
            rel="noopener noreferrer"
            target="_blank"
            className="text-[#4ade80] underline underline-offset-[3px]"
          >
            Google Privacy Policy
          </a>
          . Browser controls can restrict cookies; blocking cookies alone does
          not necessarily stop Analytics requests. This website analytics setup
          does not describe the separate Google Play Android app.
        </p>
        <p className="text-[#cbd5e1] my-3">
          Our backend records limited operational information such as request
          methods, paths, response status, access tier and generic failure
          events. Payment logging is configured to omit payer email addresses,
          access codes, device identifiers, transaction identifiers, request
          bodies and queries, raw payment responses, and error details that
          could contain personal information. This does not erase older logs or
          legacy payment records. Providers maintain their own records under
          their policies.
        </p>
        <p className="text-[#cbd5e1] my-3">
          The calculator does not include an advertising SDK or send local club
          and profile settings to advertisers. A service worker caches website
          files for loading and offline use. External services may use their own
          cookies or storage.
        </p>

        <h2 className="text-[22px] leading-[1.35] font-bold text-white mt-[34px] mb-3">
          3. Payments and legacy access records
        </h2>
        <p className="text-[#cbd5e1] my-3">
          The current web calculator is free. If a web release offers paid
          access or subscriptions, payments are processed through PayPal. Caddie
          Wizard does not collect or store credit card numbers. A PayPal payment
          link takes you to PayPal, whose{" "}
          <a
            href="https://www.paypal.com/us/legalhub/privacy-full"
            rel="noopener noreferrer"
            target="_blank"
            className="text-[#4ade80] underline underline-offset-[3px]"
          >
            privacy policy
          </a>{" "}
          applies. Do not enter payment-card or bank credentials into Caddie
          Wizard.
        </p>
        <p className="text-[#cbd5e1] my-3">
          Existing payment and access-code services can hold an email address,
          transaction or order reference, access code, access tier and expiry,
          activation date, and an app-generated device identifier. These support
          payment confirmation and legacy access verification and are separate
          from local calculator profiles. If an access or confirmation email is
          sent through Resend, its recipient address and message content are
          provided for delivery. Payment processors and email providers may
          retain records under their policies.
        </p>

        <h2 className="text-[22px] leading-[1.35] font-bold text-white mt-[34px] mb-3">
          4. Support, providers and disclosures
        </h2>
        <p className="text-[#cbd5e1] my-3">
          If you email us, we receive your email address, message and
          attachments and use them to respond, investigate the issue or handle a
          privacy request. Share only what is needed; do not send passwords,
          access codes, or full payment-card or bank details.
        </p>
        <p className="text-[#cbd5e1] my-3">
          Hosting, payment and email providers may process information outside
          your country. Information may also be disclosed to comply with legal
          obligations or lawful requests, prevent abuse, or protect the service
          and its users. External links, including PayPal and YouTube, are
          subject to those services&apos; policies.
        </p>

        <h2 className="text-[22px] leading-[1.35] font-bold text-white mt-[34px] mb-3">
          5. Retention, choices and deletion
        </h2>
        <p className="text-[#cbd5e1] my-3">
          Local settings remain until you clear them or your browser or
          operating system removes them. Backups may preserve copies under
          device settings. Cached files remain until cleared or updated. Support
          correspondence, legacy access records and payment records are retained
          for the purposes above and applicable legal or accounting obligations.
          The legacy access system does not automatically erase records on a
          fixed schedule. Providers have their own retention rules.
        </p>
        <ul className="list-disc pl-[22px] text-[#cbd5e1] space-y-2 my-3">
          <li>
            Use your browser&apos;s site-data controls to clear Caddie Wizard
            storage and cached files. This removes local profiles, club bags and
            preferences and can sign you out of legacy access sessions. Review
            backups separately.
          </li>
          <li>
            For records held by us, email{" "}
            <a
              href="mailto:caddiewizard@gmail.com?subject=Caddie%20Wizard%20privacy%20or%20data%20deletion%20request"
              className="text-[#4ade80] underline underline-offset-[3px]"
            >
              caddiewizard@gmail.com
            </a>{" "}
            with the subject &ldquo;Caddie Wizard privacy or data deletion
            request.&rdquo; Describe the record and, where relevant, the email
            used for the transaction or support conversation. We may need to
            verify your request.
          </li>
        </ul>
        <p className="text-[#cbd5e1] my-3">
          <strong className="text-white">
            Reset resets the current shot; it does not erase all saved profiles
            and clubs.
          </strong>{" "}
          We cannot remotely erase data stored only on your device. Depending on
          your location, you may have rights to access, correct, delete or
          restrict personal information held by us. Some records must be
          retained by law. Contact independent providers for records they hold.
        </p>

        <h2 className="text-[22px] leading-[1.35] font-bold text-white mt-[34px] mb-3">
          6. Security and children
        </h2>
        <p className="text-[#cbd5e1] my-3">
          The published website uses HTTPS. Calculator preferences are not
          encrypted by the calculator itself; protection depends on your
          browser and operating system. No storage or transmission system
          guarantees absolute security.
        </p>
        <p className="text-[#cbd5e1] my-3">
          The calculator does not ask for a date of birth. Parents or guardians
          who believe a child provided personal information through support or
          optional services can contact us to request review or deletion.
          Third-party services may have their own age restrictions and policies.
        </p>

        <h2 className="text-[22px] leading-[1.35] font-bold text-white mt-[34px] mb-3">
          7. Policy changes and contact
        </h2>
        <p className="text-[#cbd5e1] my-3">
          We will update this page and its date if data handling changes. For
          privacy questions or requests, contact AddictTV, the creator and
          developer of Caddie Wizard, at{" "}
          <a
            href="mailto:caddiewizard@gmail.com"
            className="text-[#4ade80] underline underline-offset-[3px]"
          >
            caddiewizard@gmail.com
          </a>
          .
        </p>

        <footer className="border-t border-[#253247] mt-9 pt-5 text-[14px] text-[#cbd5e1]">
          <Link
            href="/privacy.html"
            className="text-[#4ade80] underline underline-offset-[3px]"
          >
            Android App Privacy Policy
          </Link>{" "}
          ·{" "}
          <Link
            href="/about.html"
            className="text-[#4ade80] underline underline-offset-[3px]"
          >
            About Caddie Wizard
          </Link>{" "}
          ·{" "}
          <Link
            href="/"
            className="text-[#4ade80] underline underline-offset-[3px]"
          >
            Calculator
          </Link>
        </footer>
      </main>
    </div>
  );
}

export function AndroidPrivacyContent() {
  return (
    <div className="min-h-screen bg-[#080e1a] text-[#e2e8f0] text-[16px] leading-[1.75]">
      <main className="max-w-[780px] mx-auto px-6 pt-7 pb-12 max-[420px]:px-[18px]">
        <nav aria-label="Main" className="text-[14px]">
          <Link
            href="/"
            className="text-[#4ade80] underline underline-offset-[3px] hover:text-[#86efac]"
          >
            Back to the calculator
          </Link>
        </nav>

        <header>
          <p className="text-[#4ade80] text-[13px] font-bold tracking-[2px] mt-8 mb-2">
            CADDIE WIZARD
          </p>
          <h1 className="text-[clamp(30px,7vw,44px)] leading-[1.15] tracking-[-1px] font-bold text-white mb-4">
            Caddie Wizard Privacy Policy
          </h1>
          <p className="text-[#94a3b8] text-[14px] my-3">
            Last updated: October 17, 2026
          </p>
          <p className="text-[#cbd5e1] my-3">
            Caddie Wizard is a golf shot distance calculator for Android.
          </p>
          <p className="text-[#cbd5e1] my-3">
            This policy applies to the Caddie Wizard Android app distributed
            through Google Play. It does not cover the Caddie Wizard website,
            which has a{" "}
            <Link
              href="/website-privacy.html"
              className="text-[#4ade80] underline underline-offset-[3px]"
            >
              separate privacy policy
            </Link>
            .
          </p>
        </header>

        <section>
          <h2 className="text-[22px] leading-[1.35] font-bold text-white mt-[34px] mb-3">
            Information we collect
          </h2>
          <p className="text-[#cbd5e1] my-3">
            Caddie Wizard does not require an account or sign-in and does not
            use analytics, crash reporting, or advertising.
          </p>
          <p className="text-[#cbd5e1] my-3">
            The app does not send your shot data, bag setup, profile names, or
            settings to us or to any third party. We do not sell personal
            information.
          </p>
        </section>

        <section>
          <h2 className="text-[22px] leading-[1.35] font-bold text-white mt-[34px] mb-3">
            Information stored on your device
          </h2>
          <p className="text-[#cbd5e1] my-3">
            The app saves the following on your device so they remain available
            when you reopen it:
          </p>
          <ul className="list-disc pl-[22px] text-[#cbd5e1] space-y-1.5 my-3">
            <li>
              Your bag setup, including club names, distances, and which clubs
              are in each bag.
            </li>
            <li>Profile names.</li>
            <li>Lie preset factors.</li>
            <li>Your handedness setting.</li>
            <li>Your shot bias setting.</li>
          </ul>
          <p className="text-[#cbd5e1] my-3">
            Caddie Wizard is excluded from Android Auto Backup and
            device-to-device transfer, so these saved settings are not copied
            through those services to your Google account or a new phone.
          </p>
        </section>

        <section id="delete-data">
          <h2 className="text-[22px] leading-[1.35] font-bold text-white mt-[34px] mb-3">
            How to delete your data
          </h2>
          <p className="text-[#cbd5e1] my-3">
            You can delete all saved app data by opening your device&apos;s
            Settings → Apps → Caddie Wizard → Storage → Clear data. The exact
            menu names may vary by device.
          </p>
          <p className="text-[#cbd5e1] my-3">
            Uninstalling the app also removes its locally saved data.
          </p>
        </section>

        <section>
          <h2 className="text-[22px] leading-[1.35] font-bold text-white mt-[34px] mb-3">
            Permissions
          </h2>
          <p className="text-[#cbd5e1] my-3">
            Caddie Wizard declares the Internet permission, but the app itself
            makes no network requests. Your shot data, bag setup, profile names,
            and settings remain stored locally. The app does not request access
            to your location, contacts, camera, microphone, photos, or files.
          </p>
        </section>

        <section>
          <h2 className="text-[22px] leading-[1.35] font-bold text-white mt-[34px] mb-3">
            Links to other websites and apps
          </h2>
          <p className="text-[#cbd5e1] my-3">
            Caddie Wizard has a button that opens the creator&apos;s YouTube
            channel. It opens in the YouTube app if available, or in your web
            browser otherwise. Nothing plays inside Caddie Wizard.
          </p>
          <p className="text-[#cbd5e1] my-3">
            YouTube and your browser handle information under their own privacy
            policies when you use them.
          </p>
        </section>

        <section>
          <h2 className="text-[22px] leading-[1.35] font-bold text-white mt-[34px] mb-3">
            Google Play purchases
          </h2>
          <p className="text-[#cbd5e1] my-3">
            Purchases of the Android app are processed by Google Play under
            Google&apos;s privacy policy. Caddie Wizard does not collect or
            store payment card details.
          </p>
          <p className="text-[#cbd5e1] my-3">
            Caddie Wizard has no in-app purchases. The app itself does not
            receive or store purchase information.
          </p>
        </section>

        <section>
          <h2 className="text-[22px] leading-[1.35] font-bold text-white mt-[34px] mb-3">
            Children&apos;s privacy
          </h2>
          <p className="text-[#cbd5e1] my-3">
            Caddie Wizard does not knowingly collect personal information from
            children under 13.
          </p>
        </section>

        <section>
          <h2 className="text-[22px] leading-[1.35] font-bold text-white mt-[34px] mb-3">
            Changes to this policy
          </h2>
          <p className="text-[#cbd5e1] my-3">
            If this policy changes, the updated version will be posted at the
            same address with a new &quot;Last updated&quot; date.
          </p>
        </section>

        <section id="contact">
          <h2 className="text-[22px] leading-[1.35] font-bold text-white mt-[34px] mb-3">
            Contact
          </h2>
          <p className="text-[#cbd5e1] my-3">
            If you have questions about this policy, contact us at{" "}
            <a
              href="mailto:caddiewizard@gmail.com"
              className="text-[#4ade80] underline underline-offset-[3px]"
            >
              caddiewizard@gmail.com
            </a>
            .
          </p>
        </section>

        <footer className="border-t border-[#253247] mt-9 pt-5 text-[14px] text-[#cbd5e1]">
          Caddie Wizard ·{" "}
          <Link
            href="/website-privacy.html"
            className="text-[#4ade80] underline underline-offset-[3px]"
          >
            Website Privacy Policy
          </Link>{" "}
          ·{" "}
          <Link
            href="/about.html"
            className="text-[#4ade80] underline underline-offset-[3px]"
          >
            About Caddie Wizard
          </Link>{" "}
          ·{" "}
          <Link
            href="/"
            className="text-[#4ade80] underline underline-offset-[3px]"
          >
            Calculator
          </Link>
        </footer>
      </main>
    </div>
  );
}
