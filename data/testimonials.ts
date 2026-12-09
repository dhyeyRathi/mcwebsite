export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "rahul-mehta",
    quote:
      "Manav Canvassing made buying cattle feed ingredients much easier for us. With their mill network, we get fair market rates without coordinating with ten different suppliers.",
    name: "Rahul Mehta",
    role: "Director, Mehta Agro Exports",
  },
  {
    id: "ankit-shah",
    quote:
      "Running a feed mill means dependable raw material supply comes first. Manav Canvassing delivers consistent lots with straightforward pricing and zero surprises.",
    name: "Ankit Shah",
    role: "Operations Head, Global Feed Solutions",
  },
  {
    id: "priya-patel",
    quote:
      "They understand the cattle feed market well and negotiate solid deals directly with processors. Sourcing through them has saved our team hours of follow-up.",
    name: "Priya Patel",
    role: "Procurement Manager, Patel Organics",
  },
  {
    id: "sanjay-verma",
    quote:
      "We have been booking lots with Manav Canvassing for over five years. Prompt updates and reliable mill suppliers keep our dairy feed schedule on track.",
    name: "Sanjay Verma",
    role: "Founder, Verma Dairy Feeds",
  },
  {
    id: "neha-singh",
    quote:
      "Straightforward, responsive, and dependable on dispatches. Their daily inputs on grain rates have helped us plan our seasonal buying much better.",
    name: "Neha Singh",
    role: "Head of Sourcing, Singh & Sons Agro",
  },
];
