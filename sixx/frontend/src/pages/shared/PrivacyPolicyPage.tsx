import { Link } from "react-router-dom";
import SEOHead from "../../components/SEOHead";
import PolicyLayout from "./PolicyLayout";
import PolicySection from "./PolicySection";

const sections = [
	{ id: "scope", title: "Scope" },
	{ id: "information", title: "Information We Collect" },
	{ id: "use", title: "How We Use Information" },
	{ id: "sharing", title: "Sharing and Service Providers" },
	{ id: "storage", title: "Storage and Security" },
	{ id: "choices", title: "Your Choices and Requests" },
	{ id: "other-sites", title: "Other Platforms and Sites" },
	{ id: "changes", title: "Changes and Contact" },
];

export default function PrivacyPolicyPage() {
	return (
		<>
			<SEOHead title="Privacy Policy" description="Learn how Fantome Technologies handles information collected through its ecosystem website." path="/privacy-policy" />
			<PolicyLayout title="Privacy Policy" eyebrow="Company Policies" subtitle="How information is collected and used when you visit and interact with the Fantome Technologies website." sections={sections}>
				<PolicySection id="scope" title="Scope">
					<p>This policy describes information collected through the Fantome Technologies corporate and ecosystem website, including its blog, newsletter, contact forms, and job applications. Individual platforms may have their own privacy policies and practices.</p>
				</PolicySection>
				<PolicySection id="information" title="Information We Collect">
					<p>Information you provide may include your name, email address, contact message, newsletter subscription, and job application details such as your phone number, cover letter, or resume link. Staff accounts may also contain employment and account information.</p>
					<p>The website may record technical and usage information, such as pages visited, approximate time on a page, platform-link clicks, and anonymous browser-session identifiers. Article reactions use a browser identifier to remember a vote. Website servers and service providers may also receive information such as IP addresses and browser details.</p>
					<p>Browser storage is used for functions such as staff sign-in, anonymous analytics sessions, and remembering article reactions. You can manage browser storage through your browser settings; clearing it may affect those functions.</p>
				</PolicySection>
				<PolicySection id="use" title="How We Use Information">
					<p>Information is used to operate and improve the website, respond to inquiries, review applications, manage staff accounts, send requested updates, measure website activity, protect the website, and address legal or operational requirements.</p>
					<p>Newsletter subscribers receive the weekly Fantome Tech Brief every Friday and monthly Company Updates. Newsletter messages include an unsubscribe link.</p>
				</PolicySection>
				<PolicySection id="sharing" title="Sharing and Service Providers">
					<p>Information may be processed by providers that help host the website, store data, deliver email, or operate related infrastructure. It may also be disclosed where required by law, to protect rights and safety, or in connection with a business transaction. External links lead to services with their own privacy practices.</p>
				</PolicySection>
				<PolicySection id="storage" title="Storage and Security">
					<p>Information is retained as needed for the purposes described here, subject to operational and legal requirements. Retention may vary by type of information. Safeguards are used to protect information, but no method of storage or transmission is completely secure.</p>
				</PolicySection>
				<PolicySection id="choices" title="Your Choices and Requests">
					<p>You may unsubscribe using the link in a newsletter email. Depending on where you live, you may have rights to request access, correction, or deletion of personal information, or other choices regarding its use. Requests may be subject to verification and applicable exceptions.</p>
					<p>To make a privacy request, use the <Link to="/contact">contact page</Link> and describe your request. Please do not include sensitive information unless it is needed to respond.</p>
				</PolicySection>
				<PolicySection id="other-sites" title="Other Platforms and Sites">
					<p>This policy does not replace the privacy notices of separately operated ecosystem platforms or third-party sites. Review their notices before providing information to them.</p>
				</PolicySection>
				<PolicySection id="changes" title="Changes and Contact">
					<p>We may update this policy as the website or our practices change. Questions about this policy or your information can be sent through the <Link to="/contact">contact page</Link>. See also our <Link to="/data-protection">Data Protection Policy</Link>.</p>
				</PolicySection>
			</PolicyLayout>
		</>
	);
}
