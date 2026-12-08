import { Link } from "react-router-dom";
import SEOHead from "../../components/SEOHead";
import PolicyLayout from "./PolicyLayout";
import PolicySection from "./PolicySection";

const sections = [
	{ id: "scope", title: "Scope and Acceptance" },
	{ id: "use", title: "Use of the Website" },
	{ id: "content", title: "Website Content" },
	{ id: "submissions", title: "Submissions and Accounts" },
	{ id: "external", title: "Other Platforms and Links" },
	{ id: "availability", title: "Availability and Disclaimers" },
	{ id: "changes", title: "Changes and Contact" },
];

export default function TermsPage() {
	return (
		<>
			<SEOHead title="Terms of Service" description="Read the terms for using the Fantome Technologies corporate and ecosystem website." path="/terms-of-service" />
			<PolicyLayout title="Terms of Service" eyebrow="Company Policies" subtitle="The terms that apply when you access and use the Fantome Technologies website." sections={sections}>
				<PolicySection id="scope" title="Scope and Acceptance">
					<p>These terms apply to the Fantome Technologies corporate and ecosystem website, including its blog, contact forms, newsletter, and careers pages. By using this website, you agree to these terms. If you do not agree, please do not use the website.</p>
					<p>Individual ecosystem platforms or services may have separate terms that apply to their use.</p>
				</PolicySection>
				<PolicySection id="use" title="Use of the Website">
					<p>You may use the website for lawful purposes. Do not interfere with its operation or security, access restricted areas without authorization, introduce malicious code, impersonate another person, or misuse forms and other features.</p>
					<p>Access to staff and administrative areas is limited to authorized users. You are responsible for protecting your account credentials and notifying Fantome Technologies if you suspect unauthorized access.</p>
				</PolicySection>
				<PolicySection id="content" title="Website Content">
					<p>Website text, branding, images, and other materials belong to Fantome Technologies or their respective rights holders. You may view and share links to public pages, but these terms do not transfer ownership or grant permission to reuse protected materials beyond what applicable law allows.</p>
					<p>Information on the website is provided for general informational purposes and may change. Descriptions of planned products or initiatives do not guarantee their availability.</p>
				</PolicySection>
				<PolicySection id="submissions" title="Submissions and Accounts">
					<p>When you contact us or submit an application, provide accurate information and only material you have the right to share. Submitting an application does not guarantee an interview, employment, or a response. Information you submit is handled as described in the <Link to="/privacy-policy">Privacy Policy</Link>.</p>
					<p>You may unsubscribe from newsletter messages, including the weekly Tech Brief and monthly Company Updates, using the link in any email.</p>
				</PolicySection>
				<PolicySection id="external" title="Other Platforms and Links">
					<p>The website may link to ecosystem platforms and third-party websites. Their content, services, and terms may differ from those of this website. Review the applicable terms and policies before using them.</p>
				</PolicySection>
				<PolicySection id="availability" title="Availability and Disclaimers">
					<p>We may update, suspend, or discontinue website features. The website and its content are provided on an "as available" basis; availability, accuracy, and uninterrupted access are not guaranteed. Nothing in these terms limits rights or remedies that cannot be limited under applicable law.</p>
				</PolicySection>
				<PolicySection id="changes" title="Changes and Contact">
					<p>We may revise these terms as the website or our operations change. The current version will be available on this page. For questions about these terms, use the <Link to="/contact">contact page</Link>.</p>
				</PolicySection>
			</PolicyLayout>
		</>
	);
}
