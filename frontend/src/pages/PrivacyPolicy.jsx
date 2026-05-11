import React from 'react'
import Title from '../components/Title'

const EFFECTIVE_DATE = 'May 9, 2026'

const PrivacyPolicy = () => {
  return (
    <div className='min-h-screen bg-gray-50 px-4 sm:px-6 lg:px-8 pt-10 pb-16'>
      <div className='text-center text-2xl mb-6 text-gray-900 font-semibold tracking-wide'>
        <Title text1={'PRIVACY'} text2={'POLICY'} />
      </div>

      <div className='max-w-4xl mx-auto bg-white border border-gray-200 rounded-2xl shadow-sm p-6 sm:p-10 text-gray-700'>
        <p className='text-sm sm:text-base text-gray-600'>
          Effective date: <span className='font-medium text-gray-900'>{EFFECTIVE_DATE}</span>
        </p>

        <div className='mt-8 space-y-7 text-sm sm:text-base leading-relaxed'>
          <section>
            <h2 className='text-lg sm:text-xl font-semibold text-gray-900'>1. Overview</h2>
            <p className='mt-2 text-gray-600'>
              This Privacy Policy explains how we collect, use, share, and protect your information when you use our
              website and services (the “Services”). By using the Services, you agree to the practices described in this
              policy.
            </p>
            <p className='mt-2 text-gray-600'>
              If you do not agree, please do not use the Services.
            </p>
          </section>

          <section>
            <h2 className='text-lg sm:text-xl font-semibold text-gray-900'>2. Information We Collect</h2>
            <p className='mt-2 text-gray-600'>We collect information in the following ways:</p>
            <ul className='mt-3 list-disc pl-5 text-gray-600 space-y-2'>
              <li>
                <span className='font-medium text-gray-800'>Information you provide:</span> such as your name, email
                address, phone number, shipping/billing address, and order details when you create an account, place an
                order, or contact us.
              </li>
              <li>
                <span className='font-medium text-gray-800'>Payment information:</span> payments are processed by our
                payment providers. We generally do not store full card numbers on our servers. Our payment providers may
                collect payment details to complete a transaction.
              </li>
              <li>
                <span className='font-medium text-gray-800'>Device and usage data:</span> such as IP address, browser
                type, device identifiers, pages viewed, and interactions with the Services.
              </li>
              <li>
                <span className='font-medium text-gray-800'>Cookies and local storage:</span> we may use cookies and
                similar technologies (including local storage) to keep you signed in, remember your cart, and improve your
                experience.
              </li>
            </ul>
          </section>

          <section>
            <h2 className='text-lg sm:text-xl font-semibold text-gray-900'>3. How We Use Your Information</h2>
            <p className='mt-2 text-gray-600'>We may use your information to:</p>
            <ul className='mt-3 list-disc pl-5 text-gray-600 space-y-2'>
              <li>Provide, operate, and maintain the Services (including processing orders and delivering products).</li>
              <li>Communicate with you about orders, support requests, and important updates.</li>
              <li>Prevent fraud, abuse, and unauthorized access.</li>
              <li>Improve and personalize the Services (including troubleshooting and performance monitoring).</li>
              <li>Comply with legal obligations and enforce our terms.</li>
            </ul>
          </section>

          <section>
            <h2 className='text-lg sm:text-xl font-semibold text-gray-900'>4. How We Share Your Information</h2>
            <p className='mt-2 text-gray-600'>We may share your information in limited circumstances, such as:</p>
            <ul className='mt-3 list-disc pl-5 text-gray-600 space-y-2'>
              <li>
                <span className='font-medium text-gray-800'>Service providers:</span> with vendors who help us run the
                Services (e.g., payment processing, delivery/shipping, hosting, customer support). They may access
                information only to perform tasks for us.
              </li>
              <li>
                <span className='font-medium text-gray-800'>Legal and safety:</span> if required by law, court order, or
                if necessary to protect the rights, property, or safety of us, our users, or others.
              </li>
              <li>
                <span className='font-medium text-gray-800'>Business transfers:</span> if we are involved in a merger,
                acquisition, or sale of assets, your information may be transferred as part of that transaction.
              </li>
            </ul>
            <p className='mt-3 text-gray-600'>We do not sell your personal information.</p>
          </section>

          <section>
            <h2 className='text-lg sm:text-xl font-semibold text-gray-900'>5. Cookies and Similar Technologies</h2>
            <p className='mt-2 text-gray-600'>
              Cookies are small files stored on your device. We may use cookies or similar technologies to:
            </p>
            <ul className='mt-3 list-disc pl-5 text-gray-600 space-y-2'>
              <li>Keep you signed in and maintain session state.</li>
              <li>Remember your preferences and cart.</li>
              <li>Understand how the Services are used so we can improve them.</li>
            </ul>
            <p className='mt-3 text-gray-600'>
              You can control cookies through your browser settings. Disabling cookies may affect some features.
            </p>
          </section>

          <section>
            <h2 className='text-lg sm:text-xl font-semibold text-gray-900'>6. Data Retention</h2>
            <p className='mt-2 text-gray-600'>
              We keep personal information for as long as necessary to provide the Services, complete transactions,
              comply with legal obligations, resolve disputes, and enforce agreements. Retention periods may vary
              depending on the type of data and applicable requirements.
            </p>
          </section>

          <section>
            <h2 className='text-lg sm:text-xl font-semibold text-gray-900'>7. Security</h2>
            <p className='mt-2 text-gray-600'>
              We use reasonable administrative, technical, and physical safeguards designed to protect your information.
              However, no method of transmission or storage is completely secure, so we cannot guarantee absolute
              security.
            </p>
          </section>

          <section>
            <h2 className='text-lg sm:text-xl font-semibold text-gray-900'>8. Your Choices and Rights</h2>
            <p className='mt-2 text-gray-600'>Depending on your location, you may have certain rights, including to:</p>
            <ul className='mt-3 list-disc pl-5 text-gray-600 space-y-2'>
              <li>Access, correct, or update your personal information.</li>
              <li>Request deletion of your personal information, subject to legal and contractual restrictions.</li>
              <li>Object to or restrict certain processing in some circumstances.</li>
              <li>Opt out of marketing communications (if any) by following the unsubscribe instructions.</li>
            </ul>
            <p className='mt-3 text-gray-600'>
              To make a request, contact us using the details in the “Contact Us” section.
            </p>
          </section>

          <section>
            <h2 className='text-lg sm:text-xl font-semibold text-gray-900'>9. Children’s Privacy</h2>
            <p className='mt-2 text-gray-600'>
              Our Services are not intended for children under 13 (or the minimum age required by local law). We do not
              knowingly collect personal information from children.
            </p>
          </section>

          <section>
            <h2 className='text-lg sm:text-xl font-semibold text-gray-900'>10. International Transfers</h2>
            <p className='mt-2 text-gray-600'>
              Your information may be processed in countries other than where you live, including where our service
              providers operate. We take steps to protect information in line with this policy.
            </p>
          </section>

          <section>
            <h2 className='text-lg sm:text-xl font-semibold text-gray-900'>11. Changes to This Policy</h2>
            <p className='mt-2 text-gray-600'>
              We may update this Privacy Policy from time to time. We will post the updated version on this page and
              update the effective date.
            </p>
          </section>

          <section>
            <h2 className='text-lg sm:text-xl font-semibold text-gray-900'>12. Contact Us</h2>
            <p className='mt-2 text-gray-600'>
              If you have questions about this Privacy Policy or our privacy practices, contact us at:
            </p>
            <div className='mt-3 rounded-xl border border-gray-200 bg-gray-50 p-4 text-gray-700'>
              <p><span className='font-medium text-gray-900'>Email:</span> contact@ourstore.com</p>
              <p className='mt-1'><span className='font-medium text-gray-900'>Phone:</span> +94 77 369 8457</p>
            </div>
          </section>

          <p className='text-xs sm:text-sm text-gray-500'>
            This page is provided as general information and may need adjustment to match your business, data flows, and
            legal requirements.
          </p>
        </div>
      </div>
    </div>
  )
}

export default PrivacyPolicy
