/**
 * Route-level insights for the legal pages.
 * The policy text itself stays in the page components; this section adds
 * practical explanations, questions and evidence around the same topic.
 */

export const LEGAL_ROUTE_INSIGHTS = {
  '/privacy-policy': {
    group: 'legal',
    eyebrow: 'Privacy at Faithandlifetech',
    heading: 'How We Handle Personal Information',
    intro:
      'Faithandlifetech collects only the information needed to respond to enquiries, deliver services and operate this website responsibly. This overview explains the practical choices behind our Privacy Policy in plain language, including what we collect, why we collect it and how you can ask questions or exercise your rights.',
    paragraphs: [
      'When you contact us, request a consultation or work with our team, we may receive details such as your name, organisation, email address, phone number and the context you choose to share. We use that information to answer your enquiry, prepare a proposal, deliver agreed work and maintain necessary business records. We do not sell personal information.',
      'We keep information only for as long as it is needed for the purpose it was collected, or as required by applicable law and legitimate business records. Access is limited to people who need it to do their work, and we use reputable service providers with appropriate safeguards. You can contact us to ask about your information, request a correction or raise a concern.',
    ],
    checklistTitle: 'Privacy questions this page answers',
    checklist: [
      'What personal information we collect and why.',
      'How enquiries, proposals and client records are handled.',
      'How long information is kept and who can access it.',
      'How to contact us about privacy or exercise your rights.',
    ],
    faqHeading: 'Questions about privacy',
    questions: [
      {
        q: 'What personal information does Faithandlifetech collect?',
        a: 'We collect information you provide directly, such as your name, email address, phone number, organisation and the details of your enquiry or project. Website analytics may also record general usage information. We do not need sensitive personal information to answer a routine business enquiry, so please share only what is relevant.',
      },
      {
        q: 'How can I request access to or correction of my information?',
        a: 'Email reachus@faithandlifetech.com with your request and enough detail for us to identify the relevant records. We may need to verify your identity before acting. We will explain what information we hold, correct inaccurate details where appropriate or discuss any limitation that applies under relevant privacy law.',
      },
      {
        q: 'Does Faithandlifetech sell or share personal information?',
        a: 'We do not sell personal information. We share it only with service providers who help us operate our business, such as hosting, email and collaboration providers, or where required by law. Those providers receive only the information needed for their role and are expected to protect it appropriately.',
      },
    ],
  },

  '/terms-and-conditions': {
    group: 'legal',
    eyebrow: 'Using This Website',
    heading: 'Understanding the Terms That Apply',
    intro:
      'These notes explain the purpose of the Faithandlifetech Terms and Conditions in everyday language. The full terms govern your use of this website and any services we provide, so this overview highlights the practical points visitors and clients most often want to understand before working with us.',
    paragraphs: [
      'By using this website you agree to use it lawfully and not to interfere with its operation, security or availability. Content is provided for general information and may change as our services develop. While we work to keep details accurate, you should confirm project-specific requirements, pricing and availability with our team before relying on them for a decision.',
      'Client engagements are governed by the written proposal, agreement or statement of work for that project. Those documents define scope, deliverables, responsibilities, payment terms and timelines. If anything in a signed agreement differs from the general website terms, the signed agreement applies to that engagement. Contact us if a point is unclear before you proceed.',
    ],
    checklistTitle: 'What these terms cover',
    checklist: [
      'Acceptable use of this website and its content.',
      'How project proposals and client agreements relate to these terms.',
      'Intellectual property, confidentiality and third-party services.',
      'Limits of liability and how to raise a question or concern.',
    ],
    faqHeading: 'Questions about our terms',
    questions: [
      {
        q: 'Do these website terms replace a project agreement?',
        a: 'No. A signed proposal, contract or statement of work sets out the specific scope, deliverables, schedule, fees and responsibilities for your engagement. The website terms provide a general framework for using this site. If there is a conflict, the signed project agreement takes precedence for that work.',
      },
      {
        q: 'Can website content, pricing or availability change?',
        a: 'Yes. We may update website content, service descriptions and general information as our business evolves. Published information is not a binding quotation unless we confirm it in writing. Project pricing and availability are confirmed in a proposal after we understand your requirements, timeline and any integrations involved.',
      },
      {
        q: 'Who owns the materials produced during a project?',
        a: 'Ownership and licensing are set out in the applicable project agreement. Typically, clients receive rights to the final deliverables once agreed fees are paid, while Faithandlifetech may retain ownership of pre-existing tools, templates and know-how. Third-party software and assets remain subject to their own licences and terms.',
      },
    ],
  },

  '/cookie-policy': {
    group: 'legal',
    eyebrow: 'Cookies and Site Technology',
    heading: 'How Cookies Support This Website',
    intro:
      'This overview explains how cookies and similar technologies may be used on the Faithandlifetech website and what that means for visitors. Cookies are small pieces of information stored by your browser. They can help a site function correctly, remember preferences and understand general usage patterns.',
    paragraphs: [
      'Some cookies are necessary for the website to operate securely and reliably. Others may help us understand how pages are used so we can improve content, navigation and performance. Where consent is required, we aim to request it clearly and give you a practical way to manage your choices through your browser or any consent controls provided.',
      'You can block or delete cookies through your browser settings. Blocking all cookies may affect how some parts of a website work, but you can still contact us by email or phone. For details about the specific cookies used, how long they last and how to manage them, please read the full Cookie Policy on this page.',
    ],
    checklistTitle: 'Cookie topics explained',
    checklist: [
      'What cookies and similar technologies are.',
      'Which cookies may be necessary for site operation.',
      'How analytics or preference cookies may be used.',
      'How to manage or delete cookies in your browser.',
    ],
    faqHeading: 'Questions about cookies',
    questions: [
      {
        q: 'Are cookies required to use this website?',
        a: 'Necessary cookies may be required for core functions such as security, page delivery and remembering basic preferences. Other cookies, including analytics or marketing cookies where used, should be optional. You can manage cookies through your browser, though disabling necessary cookies may affect how parts of the site work.',
      },
      {
        q: 'How can I control cookies on my device?',
        a: 'Most browsers let you view, block or delete cookies in their privacy or security settings. The exact steps vary by browser and device. You can also use private browsing or third-party consent tools. If you clear cookies, any preferences stored in them may be reset the next time you visit.',
      },
      {
        q: 'Does this website use cookies for advertising?',
        a: 'Any advertising or marketing cookies would be described in the full Cookie Policy, along with the relevant provider and purpose. We do not assume you have consented to optional cookies simply by visiting the site. Where consent is required, you should be able to accept, decline or adjust optional categories.',
      },
    ],
  },

  '/disclaimer': {
    group: 'legal',
    eyebrow: 'Using Our Information',
    heading: 'How to Use the Information on This Site',
    intro:
      'The Faithandlifetech website shares practical information about technology, digital transformation and business improvement. This overview explains the limits of that information and how to use it sensibly. Website content is general guidance, not a substitute for advice based on your specific circumstances, systems and obligations.',
    paragraphs: [
      'Technology, pricing, regulations and platform features change over time. While we aim to keep content useful and accurate, we cannot guarantee that every page reflects the latest version or applies to your situation. Before making a significant decision, confirm the details with our team or another qualified adviser and review the current terms of any product or service you plan to use.',
      'Examples, statistics and external links are provided for context. Third-party sources and websites are outside our control, and a link does not imply endorsement. We are not responsible for decisions made solely on the basis of general website content. A written proposal or agreement defines the specific advice and deliverables we provide for a client engagement.',
    ],
    checklistTitle: 'What this disclaimer covers',
    checklist: [
      'The general, informational nature of website content.',
      'The need to confirm details before making decisions.',
      'Responsibility for third-party links and external sources.',
      'How project-specific advice is agreed in writing.',
    ],
    faqHeading: 'Questions about this disclaimer',
    questions: [
      {
        q: 'Is the information on this website professional advice?',
        a: 'Website content is general information about our services and common business technology topics. It is not legal, financial, security or other professional advice tailored to your situation. For decisions with significant consequences, use qualified advisers and confirm current requirements. Our project work is governed by a specific written agreement.',
      },
      {
        q: 'Are external links and statistics endorsed by Faithandlifetech?',
        a: 'External links are provided for reference and convenience. We do not control third-party sites and cannot guarantee their accuracy, availability or privacy practices. Statistics are attributed to their original sources at the time of publication. You should review the source and its methodology before relying on a figure for a major decision.',
      },
      {
        q: 'Does using this website create a client relationship?',
        a: 'No. Visiting the site, reading resources or sending an enquiry does not by itself create a client relationship or a binding contract. A client engagement begins only when both parties agree to a written proposal, contract or statement of work that defines the scope, responsibilities, fees and other terms.',
      },
    ],
  },
}
