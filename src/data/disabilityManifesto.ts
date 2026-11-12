import type { Section } from "./body";

// The "why disability" essay (Beginning, Assumption, Bradley example). It lives on the
// Disability page as a manifesto, not on the NRC project page.
export const disabilityManifesto: Section[] = [
  {
    "heading": "Beginning",
    "body": [
      "Due to my younger sibling’s developmental disability, I defined it as my mission to address issues such as improving the lives of people with disabilities and alleviating the guilt felt by their families. Through studying service design and business, I came to believe that these issues should be approached within the realm of the market. Over time, various experiences broadened my perspective to include designing for the vulnerable as a whole.",
      "While contemplating how to integrate service design with disability-related fields in my career, I had the opportunity in 2023 to participate in a publication project. This project brought together graduate students from diverse fields, including law, statistics, biotechnology, and service design, to discuss social trends within their respective disciplines.",
      "In my contribution, I explored the concept of approaching disability not merely from a welfare perspective, but as a market expansion strategy. Through this process, I refined my perspective and, in particular, predicted that the newly released AirPods 4 would incorporate hearing aid functionality.",
      {
        "img": "/images/full/disability-as-market-01.jpg"
      },
      {
        "link": {
          "label": "Download PDF",
          "href": "/files/disability-service-design.pdf"
        }
      }
    ]
  },
  {
    "heading": "Assumption",
    "body": [
      "Based on this idea, I developed a hypothesis grounded in the Kano model. When interpreting traditional approaches to disability through the lens of the Kano model, I found that Must-be Quality, which refers to the minimum requirements that cause dissatisfaction if unmet, can be associated with Universal Design. Similarly, One-dimensional Quality, where satisfaction increases proportionally with performance improvement, aligns with Assistive Technology.",
      "Ultimately, I realized the need for something that had been previously overlooked—an element that provides satisfaction beyond mere performance and serves as an attractive factor. I concluded that this corresponds to the domain of service design, which offers a strategic approach within the market.",
      {
        "img": "/images/full/disability-as-market-02.jpg"
      }
    ]
  },
  {
    "heading": "Example: Bradley Timepiece",
    "body": [
      "The Bradley Timepiece is a tactile luxury watch designed to meet the needs of individuals with visual impairments, allowing them to “feel” the time through movable ball bearings. Inspired by the drawbacks of conventional talking watches, which often draw unwanted attention in public spaces, the Bradley introduces an innovative “touchable watch” concept.\nThis project began with a successful Kickstarter campaign in 2013, raising $600,000 in its initial funding. Since then, the company has continued to thrive, with 98% of its sales coming from non-disabled customers. This serves as an excellent example of transforming the needs of individuals with disabilities into the wants of the general market.",
      {
        "img": "/images/full/disability-as-market-03.jpg"
      }
    ]
  }
];

export const manifestoBeginning = disabilityManifesto.find((s) => s.heading === "Beginning")!;
export const manifestoAssumption = disabilityManifesto.find((s) => s.heading === "Assumption")!;
export const manifestoExample = disabilityManifesto.find((s) => s.heading.startsWith("Example"))!;
