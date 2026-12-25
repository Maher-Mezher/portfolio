import './Privacy.css'

function goHome(event) {
  event.preventDefault()
  window.history.pushState({}, '', '/')
  window.dispatchEvent(new PopStateEvent('popstate'))
}

export default function Privacy() {
  return (
    <section className="privacy">
      <h1>Privacy Policy</h1>

      <div className="privacy-body">
        <h2>1. Overview</h2>
        <p>
          This page explains what personal data is collected when you visit this website or get in
          touch with me, why it is collected, and what rights you have. Personal data means any
          information that can be used to identify you.
        </p>

        <h2>2. Who is responsible</h2>
        <p>
          The person responsible for data processing on this website is:
        </p>
        <p>
          Maher Mezher<br />
          Lebanon<br />
        </p>
        <p>
          Email: <a href="mailto:mahermezher111@gmail.com">mahermezher111@gmail.com</a><br />
          Phone: +961 81 792 904
        </p>

        <h2>3. What data I collect and why</h2>

        <h3>Project request form</h3>
        <p>
          If you use the project request form, I receive the details you enter: your name, company,
          email address, phone number and the description of your project. I use them only to read
          and answer your request and to prepare a possible collaboration. Entering your phone number
          and company is optional.
        </p>
        <p>
          The form is sent through Formspree, which delivers your message to my inbox and may keep a
          copy in my account there. This is explained in{' '}
          <a href="https://formspree.io/legal/privacy-policy/" target="_blank" rel="noreferrer">Formspree’s privacy policy</a>.
        </p>

        <h3>Email and phone</h3>
        <p>
          If you contact me by email or phone, I keep your message and your contact details so I can
          answer you and follow up on your request.
        </p>

        <h3>Server data</h3>
        <p>
          This website is hosted by Cloudflare. When you visit, the server
          automatically records technical information such as your IP address, browser type, device
          system, the page you requested and the time of the request. This is needed to deliver the
          website securely and reliably. I do not use this data to identify you. More information is in{' '}
          <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noreferrer">Cloudflare’s privacy policy</a>.
        </p>
        <p>
          The fonts are stored on this website itself, so no data is sent to a font provider.
        </p>

        <h3>Cookies and analytics</h3>
        <p>
          This website stores a cookie named “cookie-consent” that remembers your choice for 180 days. It
          contains no personal data and is necessary for the cookie banner to work.
        </p>
        <p>
          If you click “Accept All”, I use Google Analytics, a service of Google Ireland Limited, to learn
          how visitors use this website, for example which pages are visited. This sets cookies in your
          browser, which can stay there for up to two years, and sends usage data to Google. If you click “Reject All”, Google Analytics is not loaded
          and nothing is sent to Google.
        </p>
        <p>
          The legal basis is your consent, and you can change your choice at any time in the{' '}
          <button
            type="button"
            className="privacy-cookies"
            onClick={() => window.dispatchEvent(new Event('open-cookies'))}
          >
            cookie settings
          </button>
          . If you change it to “Reject All”, Google
          Analytics stops and its cookies are deleted. More information is in{' '}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">Google’s privacy policy</a>.
        </p>

        <h2>4. Why I may process your data</h2>
        <p>
          I process your data to answer your request and to prepare a contract at your request, and
          because I have a legitimate interest in running a secure website and handling inquiries
          efficiently. Where I ask for your consent, you can withdraw it at any time.
        </p>

        <h2>5. How long I keep your data</h2>
        <p>
          I keep your inquiry for as long as needed to handle it and for 12 months afterwards, 
          unless you ask me to delete it sooner. Server data is deleted by the hosting provider after a short
          period, according to its own policy.
        </p>

        <h2>6. Who receives your data</h2>
        <p>
          I do not sell your data. It is shared only with the service providers I use, and only to the
          extent necessary:
        </p>
        <ul>
          <li>Cloudflare, which hosts this website,</li>
          <li>Formspree, which delivers the project request form,</li>
          <li>Google, which provides my email inbox (Gmail),</li>
          <li>Google Analytics, only if you click “Accept All”.</li>
        </ul>
        <p>
          These providers may process data outside your country, including in the United States, where
          data protection rules can differ from yours. Their privacy policies explain how they protect
          data in these cases.
        </p>

        <h2>7. Your rights</h2>
        <p>You have the right to:</p>
        <ul>
          <li>ask for information about the data I hold about you,</li>
          <li>have incorrect data corrected,</li>
          <li>have your data deleted,</li>
          <li>ask me to restrict how your data is used,</li>
          <li>receive your data in a common, machine-readable format,</li>
          <li>object to processing that is based on my legitimate interest,</li>
          <li>withdraw any consent you have given, at any time,</li>
          <li>complain to the data protection authority responsible for you.</li>
        </ul>
        <p>
          To use any of these rights, write to me at{' '}
          <a href="mailto:mahermezher111@gmail.com">mahermezher111@gmail.com</a>.
        </p>

        <h2>8. Security</h2>
        <p>
          This website uses an encrypted connection (HTTPS), which you can recognize by the lock
          symbol in your browser’s address bar. Data you send through the form is protected in
          transit. Still, no transmission over the internet can be guaranteed to be completely secure.
        </p>

        <h2>9. Changes to this policy</h2>
        <p>
          I may update this page when the website changes. The current version is always
          the one published here.
        </p>
        <p>Last updated: December 2026</p>

        <a className="privacy-back" href="/" onClick={goHome}>Back to home</a>
      </div>
    </section>
  )
}
