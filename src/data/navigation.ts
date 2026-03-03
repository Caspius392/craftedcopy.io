import type { NavLink, NavDropdownItem } from '../types';

export const serviceLinks: NavDropdownItem[] = [
  { label: 'Resume', href: '/resume', price: '$29' },
  { label: 'Blog Post', href: '/blog-post', price: '$39' },
  { label: 'Cover Letter', href: '/cover-letter', price: '$19' },
  { label: 'Product Description', href: '/product-description', price: '$15' },
  { label: 'Data Report', href: '/data-report', price: '$49' },
  { label: 'LinkedIn Pack', href: '/linkedin', price: '$49' },
  { label: 'Email Sequence', href: '/email-sequence', price: '$59' },
  { label: 'YouTube Script', href: '/youtube-script', price: '$49' },
  { label: 'Case Study', href: '/case-study', price: '$69' },
  { label: 'Wedding Speech', href: '/wedding-speech', price: '$59' },
  { label: 'Dating Profile', href: '/dating-profile', price: '$29' },
  { label: 'Business Plan', href: '/business-plan', price: 'from $149' },
  { label: 'Grant Proposal', href: '/grant-proposal', price: '$129' },
  { label: 'White Paper', href: '/white-paper', price: '$99' },
  { label: 'Ghostwriting', href: '/ghostwriting', price: '$79' },
  { label: 'Fiction', href: '/fiction', price: '$49' },
  { label: 'Ebook', href: '/ebook', price: 'from $199' },
];

export const mainNavLinks: NavLink[] = [
  { label: 'Pricing', href: '/pricing' },
  { label: 'FAQ', href: '/faq' },
];

export const footerLinks = {
  services: [
    { label: 'Resume', href: '/resume' },
    { label: 'Blog Post', href: '/blog-post' },
    { label: 'Cover Letter', href: '/cover-letter' },
    { label: 'Business Plan', href: '/business-plan' },
    { label: 'Ebook', href: '/ebook' },
    { label: 'All Services', href: '/pricing' },
  ],
  company: [
    { label: 'Pricing', href: '/pricing' },
    { label: 'FAQ', href: '/faq' },
  ],
  legal: [
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Refund Policy', href: '/terms#refund' },
  ],
};
