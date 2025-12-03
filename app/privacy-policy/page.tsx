import Image from "next/image"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import SectionDivider from "@/components/section-divider"

export default function PrivacyPolicyPage() {
  return (
    <main className="page-transition">
      {/* Website Background - Applied to the entire page */}
      <div className="fixed inset-0 z-[-1]">
        <Image
          src="/images/website-background.png"
          alt="The Wardens Background"
          fill
          className="object-cover object-center"
          priority
        />
      </div>

      <section className="pt-28 pb-16 relative">
        <div className="absolute inset-0 z-0 bg-black/80"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="mb-6">
            <Link href="/">
              <Button variant="ghost" className="text-gray-300 hover:text-wardens-gold">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Button>
            </Link>
          </div>

          <div className="max-w-4xl mx-auto bg-black/50 border border-wardens-gold/20 rounded-lg p-8 md:p-12">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-6 font-cinzel">
              Privacy <span className="text-wardens-gold">Policy</span>
            </h1>
            <div className="w-24 h-1 bg-wardens-gold mb-8"></div>

            <div className="space-y-6 text-gray-300">
              <p>
                <strong>Last Updated:</strong> April 1, 2025
              </p>

              <h2 className="text-xl font-bold text-white mt-8 mb-4">1. Introduction</h2>
              <p>
                Welcome to The Wardens ("we," "our," or "us"). We respect your privacy and are committed to protecting
                your personal data. This Privacy Policy explains how we collect, use, disclose, and safeguard your
                information when you visit our website, use our services, or interact with our community.
              </p>

              <h2 className="text-xl font-bold text-white mt-8 mb-4">2. Information We Collect</h2>
              <p>
                <strong>2.1 Personal Information</strong>
              </p>
              <p>We may collect personal information that you voluntarily provide to us when you:</p>
              <ul className="list-disc pl-6 space-y-2 mt-2">
                <li>Contact us through our website</li>
                <li>Register for our services</li>
                <li>Subscribe to our newsletter</li>
                <li>Participate in our community activities</li>
                <li>Connect your wallet for NFT-related activities</li>
              </ul>
              <p className="mt-4">
                This information may include your name, email address, wallet address, Discord username, and any other
                information you choose to provide.
              </p>

              <p className="mt-4">
                <strong>2.2 Automatically Collected Information</strong>
              </p>
              <p>
                When you visit our website, we may automatically collect certain information about your device,
                including:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-2">
                <li>IP address</li>
                <li>Browser type and version</li>
                <li>Operating system</li>
                <li>Time and date of your visit</li>
                <li>Pages you view</li>
                <li>Time spent on those pages</li>
              </ul>

              <p className="mt-4">
                <strong>2.3 Cookies and Similar Technologies</strong>
              </p>
              <p>
                We use cookies and similar tracking technologies to track activity on our website and hold certain
                information. Cookies are files with a small amount of data which may include an anonymous unique
                identifier. You can instruct your browser to refuse all cookies or to indicate when a cookie is being
                sent.
              </p>

              <h2 className="text-xl font-bold text-white mt-8 mb-4">3. How We Use Your Information</h2>
              <p>We use the information we collect for various purposes, including to:</p>
              <ul className="list-disc pl-6 space-y-2 mt-2">
                <li>Provide, maintain, and improve our services</li>
                <li>Process transactions and send related information</li>
                <li>Send administrative information, such as updates, security alerts, and support messages</li>
                <li>Respond to your comments, questions, and requests</li>
                <li>Communicate with you about products, services, offers, and events</li>
                <li>Monitor and analyze trends, usage, and activities in connection with our services</li>
                <li>Detect, prevent, and address technical issues</li>
                <li>Protect against harmful, unauthorized, or illegal activity</li>
              </ul>

              <h2 className="text-xl font-bold text-white mt-8 mb-4">4. Sharing Your Information</h2>
              <p>We may share your information in the following situations:</p>
              <ul className="list-disc pl-6 space-y-2 mt-2">
                <li>
                  <strong>With Service Providers:</strong> We may share your information with third-party vendors,
                  service providers, contractors, or agents who perform services for us.
                </li>
                <li>
                  <strong>Business Transfers:</strong> We may share or transfer your information in connection with, or
                  during negotiations of, any merger, sale of company assets, financing, or acquisition of all or a
                  portion of our business.
                </li>
                <li>
                  <strong>With Your Consent:</strong> We may disclose your information for any other purpose with your
                  consent.
                </li>
                <li>
                  <strong>Legal Requirements:</strong> We may disclose your information where required to do so by law
                  or in response to valid requests by public authorities.
                </li>
              </ul>

              <h2 className="text-xl font-bold text-white mt-8 mb-4">5. Data Security</h2>
              <p>We strive to protect data, we do so in accordance with the UK GDPR.</p>

              <h2 className="text-xl font-bold text-white mt-8 mb-4">6. Your Data Protection Rights</h2>
              <p>Depending on your location, you may have the following rights:</p>
              <ul className="list-disc pl-6 space-y-2 mt-2">
                <li>The right to access, update, or delete your information</li>
                <li>The right to rectification if your information is inaccurate or incomplete</li>
                <li>The right to object to our processing of your personal data</li>
                <li>The right to request restriction of processing your personal data</li>
                <li>The right to data portability</li>
                <li>The right to withdraw consent</li>
              </ul>

              <h2 className="text-xl font-bold text-white mt-8 mb-4">7. Children's Privacy</h2>
              <p>
                Our services are not suitable for those under the age 18, or the age of majority in your jurisdiction.
                If you believe a minor's information has been submitted to or through our services, please contact
                immediately to process a data deletion request.
              </p>

              <h2 className="text-xl font-bold text-white mt-8 mb-4">8. Changes to This Privacy Policy</h2>
              <p>
                We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new
                Privacy Policy on this page and updating the "Last Updated" date at the top of this Privacy Policy.
              </p>

              <h2 className="text-xl font-bold text-white mt-8 mb-4">9. Contact Us</h2>
              <p>If you have any questions about this Privacy Policy, please contact us at:</p>
              <p className="mt-2">Email: thewardensgc@gmail.com</p>
              <p>Discord: discord.gg/thewardensgc</p>
            </div>
          </div>
        </div>
      </section>
      <SectionDivider />
    </main>
  )
}
