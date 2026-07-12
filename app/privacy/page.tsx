'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Shield } from 'lucide-react';
import Link from 'next/link';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-[#050505] relative overflow-hidden">
      {/* Film grain texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'3.5\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")',
        }}
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 py-12 md:py-20">
        {/* Back button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[#999999] hover:text-[#FF9500] transition-colors duration-300 font-mono text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <Shield className="w-12 h-12 text-[#FF9500]" />
            <h1 className="font-condensed text-[clamp(2.5rem,8vw,6rem)] leading-[0.9] tracking-tighter text-white uppercase">
              Privacy Policy
            </h1>
          </div>
          <p className="font-serif italic text-[#CCCCCC] text-lg md:text-xl max-w-2xl mx-auto">
            Your privacy matters. Learn how we protect your data.
          </p>
          <p className="font-mono text-xs text-[#666666] mt-4">Last updated: December 31, 2025</p>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <article className="prose prose-invert prose-lg max-w-none">
            <div className="bg-[#0E0E0E]/50 border border-white/10 rounded-2xl p-8 md:p-12 backdrop-blur-sm">
              <p className="text-[#CCCCCC] leading-relaxed mb-6">
                This Privacy Policy describes Our policies and procedures on the collection, use and disclosure of Your information when You use the Service and tells You about Your privacy rights and how the law protects You.
              </p>
              <p className="text-[#CCCCCC] leading-relaxed mb-8">
                We use Your Personal data to provide and improve the Service. By using the Service, You agree to the collection and use of information in accordance with this Privacy Policy.
              </p>

              <h2 className="font-condensed text-3xl text-white uppercase tracking-tight mt-12 mb-6 border-b border-white/10 pb-4">
                Interpretation and Definitions
              </h2>

              <h3 className="font-condensed text-2xl text-[#FF9500] uppercase tracking-tight mt-8 mb-4">
                Interpretation
              </h3>
              <p className="text-[#CCCCCC] leading-relaxed mb-6">
                The words whose initial letters are capitalized have meanings defined under the following conditions. The following definitions shall have the same meaning regardless of whether they appear in singular or in plural.
              </p>

              <h3 className="font-condensed text-2xl text-[#FF9500] uppercase tracking-tight mt-8 mb-4">
                Definitions
              </h3>
              <p className="text-[#CCCCCC] leading-relaxed mb-4">For the purposes of this Privacy Policy:</p>
              <ul className="space-y-3 mb-8 text-[#CCCCCC]">
                <li><strong className="text-white">Account</strong> means a unique account created for You to access our Service or parts of our Service.</li>
                <li><strong className="text-white">Affiliate</strong> means an entity that controls, is controlled by, or is under common control with a party, where "control" means ownership of 50% or more of the shares, equity interest or other securities entitled to vote for election of directors or other managing authority.</li>
                <li><strong className="text-white">Application</strong> refers to HeliosProCam, the software program provided by the Company.</li>
                <li><strong className="text-white">Company</strong> (referred to as either "the Company", "We", "Us" or "Our" in this Agreement) refers to HeliosProCam.</li>
                <li><strong className="text-white">Country</strong> refers to: Sri Lanka</li>
                <li><strong className="text-white">Device</strong> means any device that can access the Service such as a computer, a cell phone or a digital tablet.</li>
                <li><strong className="text-white">Personal Data</strong> is any information that relates to an identified or identifiable individual.</li>
                <li><strong className="text-white">Service</strong> refers to the Application.</li>
                <li><strong className="text-white">Service Provider</strong> means any natural or legal person who processes the data on behalf of the Company.</li>
                <li><strong className="text-white">Usage Data</strong> refers to data collected automatically, either generated by the use of the Service or from the Service infrastructure itself.</li>
                <li><strong className="text-white">You</strong> means the individual accessing or using the Service, or the company, or other legal entity on behalf of which such individual is accessing or using the Service, as applicable.</li>
              </ul>

              <h2 className="font-condensed text-3xl text-white uppercase tracking-tight mt-12 mb-6 border-b border-white/10 pb-4">
                Collecting and Using Your Personal Data
              </h2>

              <h3 className="font-condensed text-2xl text-[#FF9500] uppercase tracking-tight mt-8 mb-4">
                Types of Data Collected
              </h3>

              <h4 className="font-condensed text-xl text-white uppercase tracking-tight mt-6 mb-3">
                Personal Data
              </h4>
              <p className="text-[#CCCCCC] leading-relaxed mb-4">
                While using Our Service, We may ask You to provide Us with certain personally identifiable information that can be used to contact or identify You. Personally identifiable information may include, but is not limited to:
              </p>
              <ul className="space-y-2 mb-6 text-[#CCCCCC]">
                <li>Usage Data</li>
              </ul>

              <h4 className="font-condensed text-xl text-white uppercase tracking-tight mt-6 mb-3">
                Usage Data
              </h4>
              <p className="text-[#CCCCCC] leading-relaxed mb-4">Usage Data is collected automatically when using the Service.</p>
              <p className="text-[#CCCCCC] leading-relaxed mb-4">
                Usage Data may include information such as Your Device's Internet Protocol address (e.g. IP address), browser type, browser version, the pages of our Service that You visit, the time and date of Your visit, the time spent on those pages, unique device identifiers and other diagnostic data.
              </p>
              <p className="text-[#CCCCCC] leading-relaxed mb-4">
                When You access the Service by or through a mobile device, We may collect certain information automatically, including, but not limited to, the type of mobile device You use, Your mobile device's unique ID, the IP address of Your mobile device, Your mobile operating system, the type of mobile Internet browser You use, unique device identifiers and other diagnostic data.
              </p>
              <p className="text-[#CCCCCC] leading-relaxed mb-6">
                We may also collect information that Your browser sends whenever You visit Our Service or when You access the Service by or through a mobile device.
              </p>

              <h4 className="font-condensed text-xl text-white uppercase tracking-tight mt-6 mb-3">
                Information Collected while Using the Application
              </h4>
              <p className="text-[#CCCCCC] leading-relaxed mb-4">
                While using Our Application, in order to provide features of Our Application, We may collect, with Your prior permission:
              </p>
              <ul className="space-y-2 mb-4 text-[#CCCCCC]">
                <li>Pictures and other information from your Device's camera and photo library</li>
              </ul>
              <p className="text-[#CCCCCC] leading-relaxed mb-4">
                We use this information to provide features of Our Service, to improve and customize Our Service. The information may be uploaded to the Company's servers and/or a Service Provider's server or it may be simply stored on Your device.
              </p>
              <p className="text-[#CCCCCC] leading-relaxed mb-6">
                You can enable or disable access to this information at any time, through Your Device settings.
              </p>

              <h3 className="font-condensed text-2xl text-[#FF9500] uppercase tracking-tight mt-8 mb-4">
                Use of Your Personal Data
              </h3>
              <p className="text-[#CCCCCC] leading-relaxed mb-4">The Company may use Personal Data for the following purposes:</p>
              <ul className="space-y-3 mb-6 text-[#CCCCCC]">
                <li><strong className="text-white">To provide and maintain our Service</strong>, including to monitor the usage of our Service.</li>
                <li><strong className="text-white">To manage Your Account:</strong> to manage Your registration as a user of the Service.</li>
                <li><strong className="text-white">For the performance of a contract:</strong> the development, compliance and undertaking of the purchase contract for the products, items or services You have purchased.</li>
                <li><strong className="text-white">To contact You:</strong> To contact You by email, telephone calls, SMS, or other equivalent forms of electronic communication.</li>
                <li><strong className="text-white">To provide You</strong> with news, special offers, and general information about other goods, services and events which We offer.</li>
                <li><strong className="text-white">To manage Your requests:</strong> To attend and manage Your requests to Us.</li>
                <li><strong className="text-white">For business transfers:</strong> We may use Your information to evaluate or conduct a merger, divestiture, restructuring, reorganization, dissolution, or other sale or transfer of some or all of Our assets.</li>
                <li><strong className="text-white">For other purposes:</strong> We may use Your information for other purposes, such as data analysis, identifying usage trends, determining the effectiveness of our promotional campaigns and to evaluate and improve our Service.</li>
              </ul>

              <p className="text-[#CCCCCC] leading-relaxed mb-4">We may share Your personal information in the following situations:</p>
              <ul className="space-y-3 mb-8 text-[#CCCCCC]">
                <li><strong className="text-white">With Service Providers:</strong> We may share Your personal information with Service Providers to monitor and analyze the use of our Service.</li>
                <li><strong className="text-white">For business transfers:</strong> We may share or transfer Your personal information in connection with, or during negotiations of, any merger, sale of Company assets, financing, or acquisition of all or a portion of Our business to another company.</li>
                <li><strong className="text-white">With Affiliates:</strong> We may share Your information with Our affiliates, in which case we will require those affiliates to honor this Privacy Policy.</li>
                <li><strong className="text-white">With business partners:</strong> We may share Your information with Our business partners to offer You certain products, services or promotions.</li>
                <li><strong className="text-white">With other users:</strong> when You share personal information or otherwise interact in the public areas with other users, such information may be viewed by all users and may be publicly distributed outside.</li>
                <li><strong className="text-white">With Your consent:</strong> We may disclose Your personal information for any other purpose with Your consent.</li>
              </ul>

              <h3 className="font-condensed text-2xl text-[#FF9500] uppercase tracking-tight mt-8 mb-4">
                Retention of Your Personal Data
              </h3>
              <p className="text-[#CCCCCC] leading-relaxed mb-4">
                The Company will retain Your Personal Data only for as long as is necessary for the purposes set out in this Privacy Policy. We will retain and use Your Personal Data to the extent necessary to comply with our legal obligations, resolve disputes, and enforce our legal agreements and policies.
              </p>
              <p className="text-[#CCCCCC] leading-relaxed mb-8">
                The Company will also retain Usage Data for internal analysis purposes. Usage Data is generally retained for a shorter period of time, except when this data is used to strengthen the security or to improve the functionality of Our Service, or We are legally obligated to retain this data for longer periods.
              </p>

              <h3 className="font-condensed text-2xl text-[#FF9500] uppercase tracking-tight mt-8 mb-4">
                Transfer of Your Personal Data
              </h3>
              <p className="text-[#CCCCCC] leading-relaxed mb-4">
                Your information, including Personal Data, is processed at the Company's operating offices and in any other places where the parties involved in the processing are located. It means that this information may be transferred to — and maintained on — computers located outside of Your state, province, country or other governmental jurisdiction where the data protection laws may differ from those from Your jurisdiction.
              </p>
              <p className="text-[#CCCCCC] leading-relaxed mb-4">
                Your consent to this Privacy Policy followed by Your submission of such information represents Your agreement to that transfer.
              </p>
              <p className="text-[#CCCCCC] leading-relaxed mb-8">
                The Company will take all steps reasonably necessary to ensure that Your data is treated securely and in accordance with this Privacy Policy and no transfer of Your Personal Data will take place to an organization or a country unless there are adequate controls in place including the security of Your data and other personal information.
              </p>

              <h3 className="font-condensed text-2xl text-[#FF9500] uppercase tracking-tight mt-8 mb-4">
                Delete Your Personal Data
              </h3>
              <p className="text-[#CCCCCC] leading-relaxed mb-4">
                You have the right to delete or request that We assist in deleting the Personal Data that We have collected about You.
              </p>
              <p className="text-[#CCCCCC] leading-relaxed mb-4">
                Our Service may give You the ability to delete certain information about You from within the Service.
              </p>
              <p className="text-[#CCCCCC] leading-relaxed mb-4">
                You may update, amend, or delete Your information at any time by signing in to Your Account, if you have one, and visiting the account settings section that allows you to manage Your personal information. You may also contact Us to request access to, correct, or delete any personal information that You have provided to Us.
              </p>
              <p className="text-[#CCCCCC] leading-relaxed mb-8">
                Please note, however, that We may need to retain certain information when we have a legal obligation or lawful basis to do so.
              </p>

              <h3 className="font-condensed text-2xl text-[#FF9500] uppercase tracking-tight mt-8 mb-4">
                Disclosure of Your Personal Data
              </h3>

              <h4 className="font-condensed text-xl text-white uppercase tracking-tight mt-6 mb-3">
                Business Transactions
              </h4>
              <p className="text-[#CCCCCC] leading-relaxed mb-6">
                If the Company is involved in a merger, acquisition or asset sale, Your Personal Data may be transferred. We will provide notice before Your Personal Data is transferred and becomes subject to a different Privacy Policy.
              </p>

              <h4 className="font-condensed text-xl text-white uppercase tracking-tight mt-6 mb-3">
                Law Enforcement
              </h4>
              <p className="text-[#CCCCCC] leading-relaxed mb-6">
                Under certain circumstances, the Company may be required to disclose Your Personal Data if required to do so by law or in response to valid requests by public authorities (e.g. a court or a government agency).
              </p>

              <h4 className="font-condensed text-xl text-white uppercase tracking-tight mt-6 mb-3">
                Other Legal Requirements
              </h4>
              <p className="text-[#CCCCCC] leading-relaxed mb-4">
                The Company may disclose Your Personal Data in the good faith belief that such action is necessary to:
              </p>
              <ul className="space-y-2 mb-8 text-[#CCCCCC]">
                <li>Comply with a legal obligation</li>
                <li>Protect and defend the rights or property of the Company</li>
                <li>Prevent or investigate possible wrongdoing in connection with the Service</li>
                <li>Protect the personal safety of Users of the Service or the public</li>
                <li>Protect against legal liability</li>
              </ul>

              <h3 className="font-condensed text-2xl text-[#FF9500] uppercase tracking-tight mt-8 mb-4">
                Security of Your Personal Data
              </h3>
              <p className="text-[#CCCCCC] leading-relaxed mb-8">
                The security of Your Personal Data is important to Us, but remember that no method of transmission over the Internet, or method of electronic storage is 100% secure. While We strive to use commercially reasonable means to protect Your Personal Data, We cannot guarantee its absolute security.
              </p>

              <h2 className="font-condensed text-3xl text-white uppercase tracking-tight mt-12 mb-6 border-b border-white/10 pb-4">
                Children's Privacy
              </h2>
              <p className="text-[#CCCCCC] leading-relaxed mb-4">
                Our Service does not address anyone under the age of 13. We do not knowingly collect personally identifiable information from anyone under the age of 13. If You are a parent or guardian and You are aware that Your child has provided Us with Personal Data, please contact Us. If We become aware that We have collected Personal Data from anyone under the age of 13 without verification of parental consent, We take steps to remove that information from Our servers.
              </p>
              <p className="text-[#CCCCCC] leading-relaxed mb-8">
                If We need to rely on consent as a legal basis for processing Your information and Your country requires consent from a parent, We may require Your parent's consent before We collect and use that information.
              </p>

              <h2 className="font-condensed text-3xl text-white uppercase tracking-tight mt-12 mb-6 border-b border-white/10 pb-4">
                Links to Other Websites
              </h2>
              <p className="text-[#CCCCCC] leading-relaxed mb-4">
                Our Service may contain links to other websites that are not operated by Us. If You click on a third party link, You will be directed to that third party's site. We strongly advise You to review the Privacy Policy of every site You visit.
              </p>
              <p className="text-[#CCCCCC] leading-relaxed mb-8">
                We have no control over and assume no responsibility for the content, privacy policies or practices of any third party sites or services.
              </p>

              <h2 className="font-condensed text-3xl text-white uppercase tracking-tight mt-12 mb-6 border-b border-white/10 pb-4">
                Changes to this Privacy Policy
              </h2>
              <p className="text-[#CCCCCC] leading-relaxed mb-4">
                We may update Our Privacy Policy from time to time. We will notify You of any changes by posting the new Privacy Policy on this page.
              </p>
              <p className="text-[#CCCCCC] leading-relaxed mb-4">
                We will let You know via email and/or a prominent notice on Our Service, prior to the change becoming effective and update the "Last updated" date at the top of this Privacy Policy.
              </p>
              <p className="text-[#CCCCCC] leading-relaxed mb-8">
                You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.
              </p>

              <h2 className="font-condensed text-3xl text-white uppercase tracking-tight mt-12 mb-6 border-b border-white/10 pb-4">
                Contact Us
              </h2>
              <p className="text-[#CCCCCC] leading-relaxed mb-4">If you have any questions about this Privacy Policy, You can contact us:</p>
              <ul className="space-y-3 text-[#CCCCCC]">
                <li>By email: <a href="mailto:somapalagalagedara@gmail.com" className="text-[#FF9500] hover:text-[#FF9500]/80 transition-colors">somapalagalagedara@gmail.com</a></li>
                <li>By visiting this page on our website: <a href="https://www.heliosprocamera.studio/" target="_blank" rel="external nofollow noopener" className="text-[#FF9500] hover:text-[#FF9500]/80 transition-colors">https://www.heliosprocamera.studio/</a></li>
              </ul>
            </div>
          </article>
        </motion.div>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#050505] to-transparent pointer-events-none" />
    </div>
  );
}
