import { contact, telLink } from './content.js'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'

// Written against the Data Protection Act, No. 24 of 2019: section 26 (rights),
// section 29 (what people must be told) and section 48 (transfers out of Kenya).
// TODO Rollins: have this checked by a lawyer, and update it if the site starts
// using analytics, email forms or any other service that handles visitor details.
const UPDATED = '23 December 2026'
const app = contact.whatsapp ? 'WhatsApp' : 'your email app'

const ways = [
  contact.phone && <>call <a href={telLink(contact.phone)}>{contact.phone}</a></>,
  contact.email && <>email <a href={`mailto:${contact.email}`}>{contact.email}</a></>,
  contact.office && <>visit us at {contact.office}</>,
].filter(Boolean)

function Reach() {
  if (!ways.length) return <>use the <a href="/#contact">enquiry form</a></>
  return ways.map((w, i) => <span key={i}>{i > 0 && (i === ways.length - 1 ? ' or ' : ', ')}{w}</span>)
}

export default function PrivacyPage() {
  return (
    <>
      <Header home="/" />
      <main className="policy" id="top">
        <h1>Privacy policy</h1>
        <p className="updated">Last updated {UPDATED}</p>
        <p className="lead">This policy explains what Rollins Construction does with the personal details you give us through this website. It follows Kenya's Data Protection Act, 2019.</p>

        <h2>What we collect</h2>
        <p>We collect the details you type into the enquiry form:</p>
        <ul>
          <li>your name and phone number</li>
          <li>the location of your plot, if you give it</li>
          <li>the estimate you made on the site, and any notes you add</li>
        </ul>
        <p>Giving us these details is your choice. Without a name and phone number we cannot call you back.</p>
        <p>Please leave out ID numbers, bank details and other sensitive information.</p>

        <h2>Why we use it</h2>
        <p>We use your details to answer your enquiry, arrange a site visit and prepare a quotation. If you hire us, we also use them to run the contract and keep the records the law requires.</p>
        <p>We do not sell your details or use them for advertising.</p>

        <h2>How the form works</h2>
        <p>The form opens {app} with your message filled in. Nothing reaches us until you press send there. This website does not keep a copy of what you type.</p>

        <h2>Who else handles your details</h2>
        <ul>
          {contact.whatsapp
            ? <li>WhatsApp, owned by Meta, carries your message and may process it outside Kenya under <a href="https://www.whatsapp.com/legal/privacy-policy" rel="noopener">its own privacy policy</a>.</li>
            : <li>Email you send us passes through your email provider and ours, Gmail. Google may process it outside Kenya under <a href="https://policies.google.com/privacy" rel="noopener">its own privacy policy</a>.</li>}
          <li>The company that hosts this website may record technical details such as your IP address, to keep the site running and secure.</li>
          <li>Architects, engineers, subcontractors or county offices may receive details they need for your project. We share only what that work requires.</li>
          <li>Public authorities receive details when the law requires us to give them.</li>
        </ul>

        <h2>Cookies and tracking</h2>
        <p>This website does not set cookies and does not use analytics or advertising trackers. The cost estimate is worked out in your browser.</p>

        <h2>How long we keep it</h2>
        <p>We keep enquiries for as long as we need them to answer you and follow up. If you become a client, we keep project and payment records for as long as the law requires. You can ask us to delete an enquiry at any time.</p>

        <h2>How we protect it</h2>
        <p>Only the people handling your enquiry or project have access to your details. This website is built to send your message without storing it.</p>

        <h2>Your rights</h2>
        <p>Under section 26 of the Act you have the right to:</p>
        <ul>
          <li>be told how your personal details will be used</li>
          <li>see the details we hold about you</li>
          <li>object to us using all or part of them</li>
          <li>have false or misleading details corrected</li>
          <li>have false or misleading details deleted</li>
        </ul>
        <p>To use any of these rights, <Reach />.</p>

        <h2>Complaints</h2>
        <p>Please contact us first so we can try to put it right. You can also complain to the Office of the Data Protection Commissioner through <a href="https://www.odpc.go.ke/file-a-complaint" rel="noopener">its complaints page</a>.</p>

        <h2>Changes to this policy</h2>
        <p>If we change how we use personal details, we will update this page and the date at the top.</p>
      </main>
      <Footer home="/" />
    </>
  )
}
