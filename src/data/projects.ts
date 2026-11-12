import type { BodyItem, Section } from "./body";

export type { BodyItem, Section };

export type Phase = "Basic" | "Data-Driven" | "AI-Driven";
export type Domain =
  | "Disability & Healthcare"
  | "Retail & Consumer"
  | "Public Sector"
  | "Corporate Strategy"
  | "Military"
  | "Startup & Venture"
  | "Robotics & AI";

export type Project = {
  slug: string;
  title: string;
  org: string;
  period: string;
  location: string;
  phase: Phase;
  domains: Domain[];
  brief: string;
  images?: string[];
  role: string;
  outcome: string[];
  sections: Section[];
};

export const projects: Project[] = [
  {
    "slug": "undergraduate-works",
    "title": "Undergraduate Works",
    "org": "GRU (Start-up Strategic Consulting Club), Sungkyunkwan University",
    "period": "2020 – 2021",
    "location": "Seoul, Korea",
    "phase": "Basic",
    "domains": [
      "Startup & Venture"
    ],
    "images": [
      "/images/cards/undergraduate-works.jpg"
    ],
    "brief": "After being introduced to design thinking, founded a student club to practice and apply design-thinking methodologies in real projects.",
    "role": "President, Team leader",
    "outcome": [
      "Enhanced design-thinking capabilities across diverse domains, including finance, beauty, travel, and home appliances."
    ],
    "sections": [
      {
        "heading": "WHY",
        "body": [
          "“To achieve universal relevance, you must think from the perspective of the majority, but true innovation happens when you think as an outlier. Become an outlier. Innovation begins there.”",
          "When I first entered university, I had no idea how to live my life. It was a journey of constantly seeking ways to design my future self.\nThat all changed when I met a professor who introduced me to design thinking. He encouraged me to become an outlier. For the first time, I began to envision my future self—a Designated Persona—and I committed myself fully to shaping it. From that point on, my undergraduate years became an intense yet enjoyable journey.\nDriven by a desire to strengthen my design thinking skills, I actively sought out opportunities. The very first thing I did was organize a service-design club called GRU, bringing together students who shared an interest in design thinking."
        ]
      },
      {
        "heading": "WHAT",
        "body": [
          "With GRU, we conducted strategy consulting projects for startups across various industries:",
          {
            "list": [
              "Designed content-based business models for an education startup",
              "Planned an app service for a travel-tech startup",
              "Organized a community festival for a co-living / co-working startup",
              "Proposed a character-based branding ecosystem for a shared e-scooter company"
            ]
          },
          {
            "img": "/images/full/undergraduate-works-01.jpg"
          },
          "These achievements helped GRU gain official recognition as a university-approved club. Since then, it has continued for more than five consecutive years, with new students carrying forward the organization and its mission.",
          "If you'd like to explore more of GRU’s work, you can visit the links below:",
          "Website: https://www.skku-startup-gru.net/",
          "Instagram: @skku_gru",
          {
            "img": "/images/full/undergraduate-works-02.jpg"
          },
          "Beyond GRU, I also worked on multiple toy projects throughout my undergraduate years. These ranged from designing new services for Samsung Bespoke and developing public health solutions, to creating mobile securities applications and customer loyalty services for small businesses.",
          "Among the projects that received awards, the following stand out:",
          {
            "list": [
              "Samsung Home Appliance Award (1st Place): Designed a new subscription service and business model linking the Samsung Qooker to food-delivery ecosystems.",
              "Mirae Asset Securities Challenge (3rd Place): Developed an NLP-based easy search and stock-recommendation feature for a mobile trading system (MTS).",
              "Sungkyunkwan University Design Competition (2nd Place): Designed and prototyped a public-hygiene solution: an antibacterial handle-sanitizing device for shared bicycles during COVID-19."
            ]
          },
          "Through these diverse experiences, I steadily strengthened my capabilities in design thinking, learning how to frame problems, generate solutions, and prototype ideas across different domains."
        ]
      }
    ]
  },
  {
    "slug": "mcst-public-communication",
    "title": "Ministry of Culture, Sports and Tourism- Public Communication Strategy Design",
    "org": "Ministry of Culture, Sports and Tourism (via SDI Lab, GRU students)",
    "period": "2021",
    "location": "Seoul, Korea",
    "phase": "Basic",
    "domains": [
      "Public Sector"
    ],
    "images": [
      "/images/cards/mcst-public-communication.jpg"
    ],
    "brief": "Operation of a participatory policy communication lab and monitoring group for digital government branding",
    "role": "Data Analysis, Visualization, and student management and operation",
    "outcome": [
      "In the case of participatory government activities by the monitoring group, results showed high levels of digital literacy and satisfaction among citizens",
      "Evidence was gathered supporting the need for ongoing education based on data-driven evidence and an understanding of data context.",
      "The initiative was selected as an OECD best practice, leading to an actual presentation."
    ],
    "sections": [
      {
        "heading": "GOAL",
        "body": [
          "Under the OECD models of 'Open Government' and 'Public Communication,' public governance needs to shift from a one-way, asymmetric communication aimed at persuading citizens, to a two-way, symmetrical mode of participation and collaboration. We proposed and tested an educational strategy framework to strengthen these capabilities."
        ]
      },
      {
        "heading": "RESEARCH MODEL",
        "body": [
          "To design the educational model, we researched the fundamental concepts, principles, and policies of OECD's open government and public communication. Based on this, we reinterpreted the six key innovation strategies for public communication in future governments, as outlined by OECD, into an educational strategy to realize the values of open government policies.",
          {
            "img": "/images/full/mcst-public-communication-01.jpg"
          }
        ]
      },
      {
        "heading": "PROCESS",
        "body": [
          "To apply and test the reinterpreted educational strategy framework, we planned to operate a participatory living lab for public officials engaged in public communication tasks. To facilitate experimentation with citizen engagement, we decided to organize a student monitoring group consisting of individuals in their early 20s. In this process, I involved the club I managed, 'GRU,' in the experiment. Consequently, I also took responsibility for the overall management of the students.",
          {
            "img": "/images/full/mcst-public-communication-02.jpg"
          },
          "To design the experiment, we analyzed exploratory context data by utilizing promotional materials previously posted on the government's social media platforms. Based on this analysis, we redefined hashtags to reflect the intended context that the government aimed to convey during the communication process and assigned them to each promotional material. Through this process, we successfully quantified qualitative data.",
          {
            "img": "/images/full/mcst-public-communication-03.jpg"
          },
          "The student monitoring group and public officials collaboratively conducted an experiment in the participatory living lab to redesign government promotional content. They performed card sorting on 100 government promotional materials with pre-designed context data, selecting those deemed meaningful. The context data of the selected cards were then analyzed using social network analysis to extract the contexts of information that are meaningfully conveyed to citizens.",
          {
            "img": "/images/full/mcst-public-communication-04.jpg"
          },
          "The student monitoring group and public officials collaboratively created new government promotional materials based on the visualized context data.",
          "As a result of citizens directly participating in and communicating during the production process, the outcomes received overall feedback highlighting improved clarity and better information delivery compared to previous materials. Furthermore, a subsequent citizen satisfaction survey demonstrated significant positive outcomes.",
          {
            "img": "/images/full/mcst-public-communication-05.jpg"
          }
        ]
      },
      {
        "heading": "RESULT",
        "body": [
          "This educational model was recognized as one of the best examples of OECD's Open Government and Public Communication initiatives. As a result, one of the student monitoring group members was invited to present these achievements.\nFurthermore, based on this education and experimentation, the Ministry of Culture, Sports, and Tourism is actively producing citizen-oriented and participatory content, such as those utilizing characters, and has received significantly better responses compared to previous efforts.",
          {
            "img": "/images/full/mcst-public-communication-06.jpg"
          }
        ]
      }
    ]
  },
  {
    "slug": "military-3d-battlefield-mapping",
    "title": "Military  - 3D Battlefield Mapping",
    "org": "ROKA, KCTC Exercise",
    "period": "2022",
    "location": "Injae, Korea",
    "phase": "Basic",
    "domains": [
      "Military"
    ],
    "images": [
      "/images/cards/military-3d-battlefield-mapping.jpg"
    ],
    "brief": "Trained soldiers on terrain and implemented a 3D map for war games to ensure the success of the base defense operation during the KCTC exercise.",
    "role": "Company Commander, responsible for operational planning",
    "outcome": [
      "Implemented a terrain prototype and conducted training through digitization and visualization using 3D mapping.",
      "In a war game simulations, effectively improved the survival rate during operations."
    ],
    "sections": [
      {
        "heading": "PROBLEM",
        "body": [
          {
            "list": [
              "To ensure the success of the border defense operation, it was crucial to carefully select the positions for soldiers' trenches and provide training to enable coordinated responses.",
              "The surrounding terrain is a dense forest, making it difficult for soldiers to familiarize themselves with the area through simple foot reconnaissance.",
              "Since the soldiers were not familiar with map reading, especially with 2D maps, it was challenging for them to understand the operational maps.",
              "Therefore, it was essential to help the soldiers understand the terrain and imagine potential enemy infiltration routes and movement, in order to increase their chances of survival."
            ]
          },
          {
            "img": "/images/full/military-3d-battlefield-mapping-01.jpg"
          }
        ]
      },
      {
        "heading": "PROCESS",
        "body": [
          "During the pre-operation preparation period, I conducted a foot reconnaissance and created a prototype using clay to select trench locations and potential enemy infiltration routes. Through 3D mapping and digitization, I visualized the terrain for the soldiers, providing simulation-based training on expected enemy movements and response strategies.",
          "* The digitalized materials could not be photographed due to military regulations",
          {
            "img": "/images/full/military-3d-battlefield-mapping-02.jpg"
          }
        ]
      },
      {
        "heading": "RESULT",
        "body": [
          "During the 6-day operation, we encountered 15 ambushes. In the final defense operation, we executed a deceptive command post role for the nearby brigade command center.\nThanks to the terrain familiarization training using the terrain model, we were able to respond effectively. Despite the tank assault, we achieved a 33% survival rate.",
          {
            "img": "/images/full/military-3d-battlefield-mapping-03.jpg"
          }
        ]
      }
    ]
  },
  {
    "slug": "military-hr-big-data",
    "title": "Military  - Research on new military HR System based on Big Data",
    "org": "ROKA",
    "period": "2022 – 2024",
    "location": "Injae, Korea",
    "phase": "Basic",
    "domains": [
      "Military"
    ],
    "images": [
      "/images/cards/military-hr-big-data.jpg"
    ],
    "brief": "By measuring soldiers' military service experiences, I proposed an HR system that uses data to predict the military service trajectory of newly enlisted personnel.",
    "role": "Company Commander, overseeing personnel and HR management",
    "outcome": [
      "Found five stages in military life experiences: 'Adaptation,' 'Growth,' 'Maturity,' 'Stagnation,' and 'Decline’.",
      "Paper was published on Korean Academy of Military Social Welfare"
    ],
    "sections": [
      {
        "heading": "PROBLEM",
        "body": [
          {
            "list": [
              "Due to conscription in SouthKorea, many soldiers struggle to adapt to military life, resulting in frequent disciplinary issues.",
              "While programs like military life counselors and green camps aim to address the sead aptation problems, there is a lack of focus on developing high-performing soldiers.",
              "Most research focuses on helping struggling soldiers, but true strength lies in improving all soldiers, particularly those who are excelling.",
              "Many conscripted soldiers view their service as a waste of time and not an opportunity for growth.",
              "Junior officers often lack the experience to address individual needs, while senior officers can predict a soldier’s service based on their own experience.",
              "By collecting data on soldiers' experiences, a predictive model can be created to forecast the military life of new recruits, tracking factors such as challenges, goals, self-realization, and skill development, which can lead to more personalized training programs for high-performing soldiers"
            ]
          },
          {
            "img": "/images/full/military-hr-big-data-01.jpg"
          }
        ]
      },
      {
        "heading": "RESEARCH MODEL",
        "body": [
          "This study aimed to develop a research model for understanding the patterns of soldiers' military lives, grounded in life cycle theory and persona theory. From enlistment to discharge, soldiers grow through their military experiences. Over time, their initial marketing persona at enlistment evolves toward the designated persona they aimed to achieve.",
          "The degree to which the marketing persona at discharge aligns with the designated persona represents a soldier's progress. The extent of goal achievement during military service constitutes the positive gap, while unachieved goals form the negative gap. These gaps are influenced by both internal military factors and external factors.",
          "The focus of this research is to quantify the experiences of exemplary soldiers through interviews and define patterns specific to each persona. Through a series of studies, the ultimate goal is to develop an HR model capable of predicting the military life of newly enlisted soldiers based on historical data.",
          {
            "img": "/images/full/military-hr-big-data-02.jpg"
          }
        ]
      },
      {
        "heading": "PROCESS",
        "body": [
          "I conducted interviews with 18 soldiers who successfully adapted to military life and analyzed their characteristics. I identified the personal traits (personas) of high-performing soldiers, measured their military life experiences, and identified both positive and negative factors contributing to goal achievement. I then analyzed the common factors among them",
          {
            "img": "/images/full/military-hr-big-data-03.jpg"
          }
        ]
      },
      {
        "heading": "RESULT",
        "body": [
          "The military life experience has been patterned into five stages: 'Adaptation,' 'Growth,' 'Maturity,' 'Stagnation,' and 'Decline.' It was found that the highest achievement rates are associated with experiencing all five stages. Based on these findings, I have written a paper and submitted it to Korean Academy of Military Social Welfare, which is currently under review. In the future, I plan to develop a predictive model using big data collected from these patterns.",
          {
            "img": "/images/full/military-hr-big-data-04.jpg"
          }
        ]
      }
    ]
  },
  {
    "slug": "veterans-reintegration",
    "title": "Military  - Supporting System for Veterans and Former Officers’ Social Reintegration",
    "org": "Federation of Korea ROTC 60th Officer",
    "period": "2022 – Present",
    "location": "Seoul, Korea",
    "phase": "Basic",
    "domains": [
      "Military"
    ],
    "images": [
      "/images/cards/veterans-reintegration.jpg"
    ],
    "brief": "Provided a service for supporting employment, healthcare, and other resources to assist the social reintegration of ROTC veterans.",
    "role": "President, responsible for policy development and organizational governance",
    "outcome": [
      "Promoted and enhanced discharge officer recruitment programs in collaboration with major corporations",
      "Hosted a job fair in partnership with Shinhan Financial group",
      "Activated a rolling recruitment pool with mid-sized and small enterprises, for discharged officers",
      "Secured hospital partnership services for discharged officers and their families"
    ],
    "sections": [
      {
        "heading": "PROBLEM",
        "body": [
          {
            "list": [
              "ROTC officers typically enlist at ages 24–26 and discharge at ages 26–28, which coincides with the typical period for young adults entering the workforce.",
              "However, due to their focus on military service, they are often unprepared for job searching and face challenges in competing with others who have been preparing for employment.",
              "This issue is especially prevalent among officers deployed to frontline positions, where enemy provocations, managing their threats, and overseeing unit operations make it difficult to prepare for post-service life.",
              "While recruitment programs for veterans existed in the past, such programs are now rare, necessitating support mechanisms for their reintegration into civilian careers."
            ]
          }
        ]
      },
      {
        "heading": "RESULT",
        "body": [
          "As the founder and president of the Federation of Korea ROTC 60th Officers, representing 3,651 officers of the ROTC 60th, I collaborated with organizations such as E-land and KB Kookmin Bank to promote and activate recruitment programs for discharged officers. Also, I led collaboration with senior discharged officers to create a continuous recruitment pool for companies they operate.",
          {
            "img": "/images/full/veterans-reintegration-01.jpg"
          },
          "Specifically, in partnership with Shinhan Financial Group, organized a joint job fair by consulting with various departments, including banking, cards, and insurance.",
          {
            "img": "/images/full/veterans-reintegration-02.jpg"
          },
          "In addition, I also established partnerships with hospitals to offer benefits to discharged officers and their families, securing agreements with healthcare providers.",
          {
            "img": "/images/full/veterans-reintegration-03.jpg"
          }
        ]
      }
    ]
  },
  {
    "slug": "saihst-hospital-metaverse",
    "title": "Hospital– Planning app-based services and contents for hospitalize patients",
    "org": "SAIHST · Samsung Advanced Institute of Health Science & Technology",
    "period": "2024 – 2025",
    "location": "Seoul, Korea",
    "phase": "Basic",
    "domains": [
      "Disability & Healthcare"
    ],
    "images": [
      "/images/cards/saihst-hospital-metaverse.jpg"
    ],
    "brief": "By using metaverse service, planning rehabilitation and welfare-oriented services, especially collaborative artwork, for hospitalized patients.",
    "role": "UI/UX Design, Service Prototyping",
    "outcome": [
      "The super app is scheduled for launch in 2025",
      "The collaborative artwork service is also planned to be integrated into the super app"
    ],
    "sections": [
      {
        "heading": "PROBLEM",
        "body": [
          {
            "list": [
              "Consistent exercise is essential for rehabilitation after patient admission and surgery, yet patients often do not engage in it voluntarily, and there is a lack of systems to measure rehabilitation progress.",
              "The monotonous and solitary time patients endure during their hospital stay can also influence the hospital's overall image.",
              "Although many services are provided for patient welfare, it is challenging for patients to explore and utilize these services during their hospital stay due to their health conditions."
            ]
          }
        ]
      },
      {
        "heading": "PROCESS",
        "body": [
          {
            "list": [
              "Conducted patient interviews to understand rehabilitation schedules, daily routines, and movement patterns",
              "Categorized hospital-provided services and implement them into app-based service",
              "Designed a domain capable of measuring patient activity levels",
              "Develop and implement programs to promote and enhance patient rehabilitation, with a focus on UI/UX design",
              "Prototype a collaborative artwork service on the metaverse using tools such as Unity and Magma"
            ]
          },
          {
            "img": "/images/full/saihst-hospital-metaverse-01.jpg"
          },
          {
            "img": "/images/full/saihst-hospital-metaverse-02.jpg"
          },
          {
            "img": "/images/full/saihst-hospital-metaverse-03.jpg"
          },
          {
            "img": "/images/full/saihst-hospital-metaverse-04.jpg"
          }
        ]
      },
      {
        "heading": "RESULT",
        "body": [
          "Developing UI/UX design for an integrated hospital service experience, with collaborative artwork services being discussed as additional content. The project is still ongoing."
        ]
      }
    ]
  },
  {
    "slug": "disability-as-market",
    "title": "Disability service design: Daily-living research with the National Rehabilitation Center and a co-creation designathon",
    "org": "National Rehabilitation Center (NRC), with AIEX at Sungkyunkwan University",
    "period": "2023 – 2024",
    "location": "Seoul, Korea",
    "phase": "Basic",
    "domains": [
      "Disability & Healthcare"
    ],
    "images": [
      "/images/cards/disability-as-market.jpg"
    ],
    "brief": "Daily-living and aging research with 9 people with developmental disabilities, stroke and spinal cord injury at the National Rehabilitation Center, followed by a co-creation designathon I organized with 40 students and judges with disabilities.",
    "role": "Research Assistant (fieldwork, commercialization strategy); organizer of the co-creation designathon",
    "outcome": [
      "Journey maps for three disability groups, coded by ICF level to mark where to intervene.",
      "Designathon with 40 students produced 9 ideas, and the top ideas became NRC’s implementation projects the following year.",
      "The fieldwork led to my graduate thesis, a quantitative method for the same problem."
    ],
    "sections": [
          {
                "heading": "Context",
                "body": [
                      "I joined an internal study at the National Rehabilitation Center (NRC), Korea’s national rehabilitation hospital and research institute, to understand the daily lives of people with disabilities and what they need. It looked at two kinds of problems faced by people with developmental disabilities, stroke and spinal cord injury: those in daily life, and those that emerge with aging.",
                      "My reason for being there is in the essay behind this work (see the Disability page): disability needs should become products people want to buy, not only assistive technology. That meant understanding users first-hand."
                ]
          },
          {
                "heading": "Field research",
                "body": [
                      "The fieldwork involved 9 people with these disabilities. We ran semi-structured interviews with a question guide, adapting on the spot, made home visits to see the context of daily life, and shadowed people at care facilities to see how their days actually unfold.",
                      {
                            "img": "/images/full/disability-as-market-04.jpg"
                      },
                      "We coded routines, frequently used objects, and interaction partners into journey maps, and coded the problem at each point by ICF (International Classification of Functioning) level to mark where to intervene.",
                      {
                            "sub": "What the journey maps showed"
                      },
                      {
                            "list": [
                                  "Working adults with developmental disabilities gave the clearest picture. They struggled with money management, clashed with coworkers over limits in job performance, and, with no one to talk to, felt lonely and were vulnerable to scams. A single broken routine could derail a whole day.",
                                  "People with spinal cord injury relied heavily on caregivers and needed rehabilitation at home. Aging worsened their pressure ulcers and reduced their function, and large wheelchairs were hard to maneuver indoors.",
                                  "People who had had a stroke often could not produce the facial expressions they intended, which made conveying emotion difficult."
                            ]
                      },
                      "My own part was strategy: planning how the proposed technologies could be commercialized and how they could extend to users without disabilities."
                ]
          },
          {
                "heading": "Co-creation designathon",
                "body": [
                      "NRC’s scope ended at analyzing the journey maps. I believed a research team’s perspective alone would limit the solutions, so I used AIEX, the design-talent training program I was organizing at my university, to co-organize a designathon with NRC. Students built solutions from the journey maps, and people with the corresponding disabilities judged them.",
                      {
                            "img": "/images/full/disability-as-market-05.jpg"
                      },
                      {
                            "list": [
                                  "I recruited the participants, formed teams based on their majors and skill sets, and designed the format and judging criteria with NRC.",
                                  "During the event, I coached each team through item selection and business models using design thinking methods.",
                                  "40 students defined personas from the journey maps and prototyped 9 ideas, including finance and routine management apps, a design that promotes rehabilitation based on in-home activity, a low-seat wheelchair for moving around the home like a cart or bath chair, and an LED mask that displays the emotion the wearer intends.",
                                  "Because feasibility is best judged by the people concerned, I recruited judges with the corresponding disabilities. The top ideas became NRC’s implementation projects the following year."
                            ]
                      }
                ]
          },
          {
                "heading": "What came next",
                "body": [
                      "The fieldwork showed how hard disability research is: daily life is hard to track, participants are hard to recruit, and whether a service works is hard to test. That raised a question: could user personas defined from data and simulated on real scenarios partially substitute for real-user validation?",
                      "NRC’s work was qualitative and done in person. My master’s thesis built a quantitative method that automates that process with algorithms.",
                      {
                            "link": {
                                  "label": "Read the graduate thesis",
                                  "href": "/research/disability-persona-augmentation"
                            }
                      }
                ]
          }
    ]
  },
  {
    "slug": "starfield-existing-branch",
    "title": "Shinesegae Starfield - Data-driven Service Design for Existing Mega-Shopping Mall Branches",
    "org": "Shinsegae Starfield (via SDI Lab)",
    "period": "2021",
    "location": "Seoul, Korea",
    "phase": "Data-Driven",
    "domains": [
      "Retail & Consumer"
    ],
    "images": [
      "/images/cards/starfield-existing-branch.jpg"
    ],
    "brief": "Analyzed crowd characteristics at existing Starfield locations to design a new journey with F&B experiences",
    "role": "Data Analysis, Visualization, Social Media data collection and NLP",
    "outcome": [
      "Identified prominent F&B brands to enhance the shopping mall's brand image",
      "Proposed route guidance by integrating the selected F&B brands into the existing key customer journeys"
    ],
    "sections": [
      {
        "heading": "GOAL",
        "body": [
          "As the client aimed to actively incorporate F&B brands in their existing malls, it became necessary to quantify customers' existing shopping mall experiences, journey patterns, and customer characteristics for each mall to design tailored services."
        ]
      },
      {
        "heading": "RESEARCH MODEL",
        "body": [
          "We utilized four research frameworks in this project: Graph Theory, Networking Persona, Brand Personality, and Process Mining.\n\nFirst, by using network-graph theory, we defined fandom behavior in shopping mall spaces as subjective and collective activities from a data-driven perspective. The Networking Persona model transitioned traditional service design personas, analyzed at an individual level, into collective-level personas.\n\nTo analyze networking personas with graph theory, we used three key metrics: Average Degree, Average Weighted Degree, and Modularity:",
          {
            "list": [
              "Average Degree: Indicates how many brands a specific customer is connected to. More diverse brand visits result in a higher number of connections. The line weight represents cumulative spending by the customer at each brand.",
              "Average Weighted Degree: Shows that when customers frequently and heavily spend at specific brands, cluster density increases, reflecting stronger customer-brand connections.",
              "Modularity: Measures how closely brands are grouped based on customer usage. Higher modularity indicates closer connections between brand clusters, revealing patterns such as the Diderot Effect and hidden brand linkages."
            ]
          },
          {
            "img": "/images/full/starfield-existing-branch-01.jpg"
          },
          "Second, the Networking Persona model was categorized into four strategies: Independent, Distributed, Integrated, and Centralized. To track the evolution of consumer networking patterns over time, we employed a growth model analysis to analyze temporal changes.",
          {
            "img": "/images/full/starfield-existing-branch-02.jpg"
          },
          "Third, customer preferences and loyalty vary by shopping mall branch. To evaluate this, we applied Aaker's Brand Personality Model. By aggregating social media hashtags related to each branch and brand, we assessed customer experiences based on the five dimensions of brand personality. This analysis identifies the brand personalities preferred at each branch, enabling strategic brand replacements.",
          {
            "img": "/images/full/starfield-existing-branch-03.jpg"
          },
          "Fourth, by using process mining techniques, we identified key customer journeys for each branch. By segmenting customers, we examined their specific journeys and tailored strategies accordingly. This approach facilitates redesigning customer journeys to enhance overall experiences.",
          {
            "img": "/images/full/starfield-existing-branch-04.jpg"
          }
        ]
      },
      {
        "heading": "PROCESS",
        "body": [
          "In order to analyze the customer experience in our client’s shopping malls, we conducted an analysis of core brand clusters and the relationships between in-mall brands and customer purchases by using Power BI.",
          {
            "img": "/images/full/starfield-existing-branch-05.jpg"
          },
          "As a result, the changes over time at each branch were analyzed and categorized based on their characteristics using the Networking Persona model. This allowed us to identify the tendency of customers at each shopping mall to gravitate toward specific brands over time.",
          {
            "img": "/images/full/starfield-existing-branch-06.jpg"
          },
          "To analyze the emotions customers associate with the shopping mall, social media data was collected and processed using NLP techniques. The preprocessed data was categorized according to the Brand Personality domain, enabling the quantification of the personality traits customers attribute to each branch and specific brands.",
          {
            "img": "/images/full/starfield-existing-branch-07.jpg"
          },
          "Additionally, process mining was used to analyze customer movement paths at each mall branch. Process mining was conducted at the customer segment level, allowing us to examine key journey paths, including F&B experiences.",
          {
            "img": "/images/full/starfield-existing-branch-08.jpg"
          }
        ]
      },
      {
        "heading": "RESULT",
        "body": [
          "The compiled information on customer characteristics, expectations, and movement paths for each branch was used to identify key target personas and their preferences. Based on these personas, we selected the brands they seek and proposed guidance strategies and CX enhancement strategies to integrate these brands into the existing customer journey.",
          {
            "img": "/images/full/starfield-existing-branch-09.jpg"
          },
          "The proposed strategies were adopted and are now being actively implemented at existing branches.",
          {
            "img": "/images/full/starfield-existing-branch-10.jpg"
          }
        ]
      }
    ]
  },
  {
    "slug": "samsung-brand-fandom",
    "title": "Samsung- Brand Fandom Analysis Between Samsung and Competitor",
    "org": "Samsung Electronics, Household Appliance Division (via SDI Lab)",
    "period": "2022 – 2024",
    "location": "Seoul, Korea",
    "phase": "Data-Driven",
    "domains": [
      "Corporate Strategy",
      "Retail & Consumer"
    ],
    "images": [
      "/images/cards/samsung-brand-fandom.jpg"
    ],
    "brief": "Consulting on Samsung Electronics' Branding Strategy Through a Comparative Analysis of Home Appliance Branding Strategies with Competitors",
    "role": "Data Analysis, Visualization",
    "outcome": [
      "Identified the factors necessary to transform customers into fans and owners",
      "Proposed branding strategies based on the findings"
    ],
    "sections": [
      {
        "heading": "GOAL",
        "body": [
          "There were no quantitative metrics to evaluate the branding performance of our client; relying solely on sales data to assess the effectiveness of their branding. In this context, we aimed to define standardized metrics to understand the company's branding status and enhance its competitiveness."
        ]
      },
      {
        "heading": "RESEARCH MODEL",
        "body": [
          "To quantify the branding status, we selected Aaker's Brand Personality Model as a framework. We collected speech data from online discussions about the client and competitor’s products and brands, preprocessed the data, and reclassified it into the domains of brand personality. This allowed us to establish metrics for quantifying customer perceptions of the brand according to branding theory.",
          {
            "img": "/images/full/samsung-brand-fandom-01.jpg"
          },
          "Rather than stopping at quantitative evaluation, we used social network analysis to propose strategies utilizing brand personality based on graph theory. In this process, the source node represented the social network source where the discussions occurred, while the target node was assigned values from the preprocessed data mapped to brand personality traits. Consequently, the edges reflected the frequency of customer mentions about the brand or product, representing the marketing power of the brand.",
          {
            "img": "/images/full/samsung-brand-fandom-02.jpg"
          }
        ]
      },
      {
        "heading": "PROCESS",
        "body": [
          "In order to assess the branding performance of our client and its main competitor, I crawled and collected verbal data from online communities regarding products and brands of the two firms. Using the data, we conducted data cleansing to filter meaningful consumer-generated data, excluding advertisements, comparisons, and price inquiries.",
          "Then we analyzed the texts for each brand and quantitatively compared them based on their brand personalities. By using Social Network Analysis, We identified and analyzed consumer clusters and their characteristics (e.g., key emotions, active communities), providing tailored marketing strategies.",
          {
            "img": "/images/full/samsung-brand-fandom-03.jpg"
          },
          "Then, we classified customer verbal data into a 2x2 matrix based on their favorability: Fan & Owner, and analyzed the characteristics of each category. Through this, we were able to not only classify each verbal source into brand personality domains but also examine them in detail based on whether the customer was a fan or an owner of the specific product or brand.",
          {
            "img": "/images/full/samsung-brand-fandom-04.jpg"
          },
          "Additionally, we used process mining to process verbal datas",
          "Through this, we identified frequently mentioned keywords and their sequences for each brand and product. Furthermore, we observed differing patterns based on whether the customer was a fan or an owner.",
          {
            "img": "/images/full/samsung-brand-fandom-05.jpg"
          }
        ]
      },
      {
        "heading": "RESULT",
        "body": [
          "Based on these insights, we proposed a strategy to ultimately convert all customers into both Fans and Owners. This strategy includes using key brand personalities and online verbal sources specific to each group, as well as utilizing the keywords and their sequences mentioned for each product and brand.",
          {
            "img": "/images/full/samsung-brand-fandom-06.jpg"
          }
        ]
      }
    ]
  },
  {
    "slug": "samsung-lifelog-minifridge",
    "title": "Samsung - Life-log Analysis for New Product Service Planning",
    "org": "Samsung Electronics, Household Appliance Division (via SDI Lab)",
    "period": "2022 – 2024",
    "location": "Seoul, Korea",
    "phase": "Data-Driven",
    "domains": [
      "Corporate Strategy",
      "Retail & Consumer"
    ],
    "images": [
      "/images/cards/samsung-lifelog-minifridge.jpg"
    ],
    "brief": "Analyzed the current usage of home appliances and customer lifestyles to develop a scenario for Samsung Affiliate A's new product",
    "role": "Data Analysis, Visualization",
    "outcome": [
      "Analyzed customer daily lives using social network analysis, process mining, and heatmaps, and proposed service designs for customer products based on these insights"
    ],
    "sections": [
      {
        "heading": "GAOL",
        "body": [
          "There was a need to increase the sales volume of the client's new product, the mini-fridge"
        ]
      },
      {
        "heading": "RESEARCH MODEL",
        "body": [
          "As I joined the project in its later stages, personas and their preferred services and brands had already been identified through data analysis. Therefore, I focused on quantifying the daily living patterns of customers within their households to determine where the proposed products and services could integrate into their routines. To achieve this, I aimed to visualize the data using social network analysis and process mining.",
          {
            "img": "/images/full/samsung-lifelog-minifridge-01.jpg"
          }
        ]
      },
      {
        "heading": "PROCESS",
        "body": [
          "Participants in the experiment were asked to keep a diary documenting 'when,' 'where,' and 'what' activities they performed within their homes during daily life. Using these completed life-logs, we conducted data analysis and visualization.",
          "Through network analysis, we were able to gain clear insights into where and what actions participants performed. Based on this, we redefined key domains within the home (e.g., kitchen, living room).",
          {
            "img": "/images/full/samsung-lifelog-minifridge-02.jpg"
          },
          "Additionally, process mining was conducted for each previously identified persona to examine their activities during weekdays and weekends. This allowed us to determine where they spent their time, how long they stayed in each location, and in what sequence, thereby identifying patterns in their daily routines.",
          {
            "img": "/images/full/samsung-lifelog-minifridge-03.jpg"
          },
          "By combining these two analyses and visualizing the results on an actual home environment blueprint, we were able to clearly represent the daily patterns of individuals with greater clarity.",
          {
            "img": "/images/full/samsung-lifelog-minifridge-04.jpg"
          }
        ]
      },
      {
        "heading": "RESULT",
        "body": [
          "The results were reviewed for each persona, and service scenarios were created and proposed to integrate our products and services into their daily patterns.",
          {
            "img": "/images/full/samsung-lifelog-minifridge-05.jpg"
          }
        ]
      }
    ]
  },
  {
    "slug": "samsung-raemian-metaverse",
    "title": "Samsung - Metaverse-based service prototyping for digital twin",
    "org": "Raemian, Samsung C&T (via SDI Lab)",
    "period": "2022 – 2024",
    "location": "Seoul, Korea",
    "phase": "Data-Driven",
    "domains": [
      "Corporate Strategy",
      "Retail & Consumer"
    ],
    "images": [
      "/images/cards/samsung-raemian-metaverse.jpg"
    ],
    "brief": "Identified metaverse services for residents through hyper-local data and a meta-analysis of Raemian, a Korean apartment brand.",
    "role": "Service scenario development, service prototyping, and student management and operation",
    "outcome": [
      "Prototype development and demonstration for the client"
    ],
    "sections": [
      {
        "heading": "GOAL",
        "body": [
          "In order to achieve value expansion through spatial expansion, our client needed to provide an expansive digital twin experience to offer premium services tailored to the residents of B, a high-end luxury residential facility."
        ]
      },
      {
        "heading": "RESEARCH MODEL",
        "body": [
          "To develop a content strategy for the metaverse, two theories combining technology and humanities were applied.",
          "First, we used prior studies on factors determining apartment residential quality to identify key qualitative elements to consider.",
          "Second, we applied Professor Jae-bung Choi's \"Phono Sapiens\" model to determine how to satisfy the digital generation.",
          {
            "img": "/images/full/samsung-raemian-metaverse-01.jpg"
          }
        ]
      },
      {
        "heading": "PROCESS",
        "body": [
          "To achieve this, residential-related data was collected to analyze people's housing needs.",
          "Verbal data related to housing was preprocessed and reclassified based on architecture-based factors and phono-sapiens factors.",
          {
            "img": "/images/full/samsung-raemian-metaverse-02.jpg"
          },
          "The redefined data was visualized on a heatmap, with the X-axis representing architecture-based factors and the Y-axis representing phono-sapiens factors.",
          "Then analyzed their correlation, grouped the main contexts, defined user needs, and reinterpreted them based on resident context to derive the final scenario.",
          {
            "img": "/images/full/samsung-raemian-metaverse-03.jpg"
          },
          "Based on the derived scenario, developed service prototypes using metaverse platforms (e.g., Zepeto, Unity).",
          "In this process, the project was carried out with a team of undergraduates, and I participated as a mentor guiding the student leading the project.",
          "I utilized specialized student industry-academia clubs (e.g., GRU) to evaluate the prototype and create demonstration videos.",
          {
            "img": "/images/full/samsung-raemian-metaverse-04.jpg"
          }
        ]
      },
      {
        "heading": "RESULT",
        "body": [
          "As a result, videos were produced for each service scenario.",
          {
            "sub": "Scenario #1. Prototype for a digital flea market utilizing parking space"
          },
          {
            "yt": "IvSHMgoIFyU"
          },
          {
            "sub": "Scenario #2. Planning of an event-based walking experience"
          },
          {
            "img": "/images/full/samsung-raemian-metaverse-05.jpg"
          },
          {
            "yt": "OMRFuc-c0vg"
          },
          {
            "sub": "Scenario #3. Utilizing community center for information dissemination"
          },
          {
            "img": "/images/full/samsung-raemian-metaverse-06.jpg"
          }
        ]
      }
    ]
  },
  {
    "slug": "starfield-new-branch-1",
    "title": "Shinesegae Starfield - Data-driven Service Design for Newly Emerging Branch #1",
    "org": "Shinsegae Starfield (via SDI Lab)",
    "period": "2021 – 2025",
    "location": "Changwon, Korea",
    "phase": "Data-Driven",
    "domains": [
      "Retail & Consumer"
    ],
    "images": [
      "/images/cards/starfield-new-branch-1.jpg"
    ],
    "brief": "Consulting on predicting customer characteristics for a newly planned Starfield location and proposing corresponding services based on these predictions.",
    "role": "Demography analysis, persona design",
    "outcome": [
      "Analyzed the characteristics of expected visitors",
      "Designed expected visit locations for each customer persona, and developed strategies accordingly"
    ],
    "sections": [
      {
        "heading": "GOAL",
        "body": [
          "As the client plans to establish a new location in Changwon, there was a need for brand-specific designs for the in-mall stores tailored to the local residents of the area."
        ]
      },
      {
        "heading": "RESEARCH MODEL",
        "body": [
          "To define customer personas based on data, Network Analysis was chosen as the primary method to identify and select clusters visualized based on Network Graph Theory. Also, to analyze the demographics of Location #1, the SQAM model, which classifies and defines collective behavior, was applied.",
          {
            "img": "/images/full/starfield-new-branch-1-01.jpg"
          }
        ]
      },
      {
        "heading": "PROCESS",
        "body": [
          "By integrating Social Network Analysis of customer credit card data with demographic insights from public population, mobility, and geography data, we identified six representative personas from four clusters for Location #1. Subsequently, the number of posts on social medias was analyzed to identify hot spots within Location #1.",
          {
            "img": "/images/full/starfield-new-branch-1-02.jpg"
          },
          "The identified locations were reclassified based on the SQAM model.",
          "Using customer movement data, an analysis was conducted to determine which customers frequently visit specific locations for each type of collective behavior. For each location in the SQAM model, we analyzed the destinations frequently visited by customers based on their purposes. As a result, we identified that customers in Location #1 exhibit specific collective behaviors based on their purposes, including major visits to 'Queue' type locations for daily convenience purposes.",
          {
            "img": "/images/full/starfield-new-branch-1-03.jpg"
          },
          {
            "img": "/images/full/starfield-new-branch-1-04.jpg"
          },
          {
            "img": "/images/full/starfield-new-branch-1-05.jpg"
          },
          {
            "img": "/images/full/starfield-new-branch-1-06.jpg"
          },
          {
            "img": "/images/full/starfield-new-branch-1-07.jpg"
          }
        ]
      },
      {
        "heading": "RESULT",
        "body": [
          "Using these insights, we designed the types of locations and services expected by each persona.",
          "Based on this, seven service strategies were proposed and adopted into the operational strategy of the currently under-construction Location #1",
          {
            "img": "/images/full/starfield-new-branch-1-08.jpg"
          }
        ]
      }
    ]
  },
  {
    "slug": "starfield-new-branch-2",
    "title": "Shinesegae Starfield - Data-driven Service Design for Newly Emerging Branch #2",
    "org": "Shinsegae Starfield (via SDI Lab)",
    "period": "2021 – 2025",
    "location": "Korea",
    "phase": "Data-Driven",
    "domains": [
      "Retail & Consumer"
    ],
    "images": [
      "/images/cards/starfield-new-branch-2.jpg"
    ],
    "brief": "Consulting on predicting customer characteristics for a newly planning Starfield location and proposing corresponding services based on these predictions.",
    "role": "Demographic analysis, Persona design",
    "outcome": [
      "Analyzed the characteristics of expected visitors",
      "Designed expected visit locations for each customer persona, and developed strategies accordingly"
    ],
    "sections": [
      {
        "heading": "GOAL",
        "body": [
          "As the client plans to establish a new branch in location #2, there was a need for brand-specific designs for the in-mall stores tailored to the local residents of the area."
        ]
      },
      {
        "heading": "RESEARCH MODEL",
        "body": [
          "To design services, a research model was developed based on answers to four key questions.\nThrough quantitative data analysis, our team aimed to define Who, How, and What Attitude to identify key personas in Location #2. We then conducted interviews with reprsentative individuals from each persona to determine what they would want from Starfield branch #2. \nThe interview framework was built based on SQAM model and psychographic variable scales derived from prior research. Using this framework, our team classified places customers visit in Location #2 and their reasons for visiting, providing insights into what customers want from Starfield.",
          {
            "img": "/images/full/starfield-new-branch-2-01.jpg"
          }
        ]
      },
      {
        "heading": "PROCESS",
        "body": [
          "To define personas, our team first analyzed the key commercial districts in Location #2.\nUsing mobility data, we identified the areas with the highest foot traffic.\nSubsequently we analyzed the number of posts on social network services to pinpoint the hot spots within Location #2.\nAdditionally, insights from demographic data analysis were incorporated, resulting in the identification of nine key commercial districs.",
          {
            "img": "/images/full/starfield-new-branch-2-02.jpg"
          },
          "Detailed analysis of the characteristics of nine commercial areas was conducted, and they were reclassified into three large-scale commercial districts based on common features.",
          {
            "img": "/images/full/starfield-new-branch-2-03.jpg"
          },
          "Through this, four personas based on the local commercial districts were identified.",
          {
            "img": "/images/full/starfield-new-branch-2-04.jpg"
          },
          "Based on the analysis of four representative personas, we selected interview participants tailored to each persona and conducted interviews.",
          "The interview questions included details about the places they frequently visit, their activities and purposes at those places, and their motivations.",
          "The interview results were coded, and the visited locations were reclassified according to the SQAM model. Additionally, the descriptions of their experiences at each type of location were reclassified using psychographic variable scales.",
          "By visualizing these findings on a heatmap with X and Y axes, we were able to identify an integrated persona of Location #2 residents and determine, based on a theoretical model, which places and experiences are valued by each persona.",
          {
            "img": "/images/full/starfield-new-branch-2-05.jpg"
          }
        ]
      },
      {
        "heading": "RESULT",
        "body": [
          "With these insights, we proposed tailored customer experience strategies for each persona.",
          "The proposed strategies were adopted and are now being actively implemented at the newly opened Starfield Branch #2.",
          {
            "img": "/images/full/starfield-new-branch-2-06.jpg"
          }
        ]
      }
    ]
  },
  {
    "slug": "vip-concierge-robot",
    "title": "VIP Concierge Robot: Service Design for Premium Guest Experience",
    "org": "Sungkyunkwan University President's Office (via SDI Lab)",
    "period": "Oct. 2024 – Jun. 2025",
    "location": "Seoul, Korea",
    "phase": "AI-Driven",
    "domains": [
      "Public Sector",
      "Robotics & AI"
    ],
    "images": [
      "/images/cards/vip-concierge-robot.jpg"
    ],
    "brief": "Commissioned by the President of Sungkyunkwan University to design a service and robotic interaction system for guest reception within the presidential office.",
    "role": "Service Design, Human–Robot Interaction Design",
    "outcome": [
      "Three serving robots, built on user tests of how they lead, bow and look, are deployed and running in the President's Office.",
      "The secretarial staff report positive visitor responses, and the university has since held a demonstration for presidents of neighboring universities and alumni association VIPs."
    ],
    "sections": [
      {
        "heading": "GOAL",
        "body": [
          "The President of Sungkyunkwan University asked for a “wow point” that would show the university’s technology to VIP guests visiting the President’s Office. To deliver it, I adopted serving robots that take over part of the protocol work traditionally done by the secretary staff, while letting the technology blend into the setting rather than feel foreign."
        ]
      },
      {
        "heading": "PROCESS",
        "body": [
          {
            "sub": "1. Establishing collaboration and context research"
          },
          {
            "list": [
              "Worked in collaboration with a robotics laboratory in the Department of Mechanical Engineering to set up the development environment for the robot system.",
              "Conducted interviews with secretary staff, the President, and various VIP visitors to understand their expectations."
            ]
          },
          {
            "sub": "2. Identifying stakeholder expectations"
          },
          {
            "list": [
              "Secretary Staff: Their existing roles consist of three main tasks—welcoming and hosting guests, providing guided explanations, and serving beverages and refreshments.",
              "President: Desired a system that reflects the legacy and heritage of Sungkyunkwan University.",
              "VIP Visitors: Wanted something novel, memorable, and unexpected."
            ]
          },
          {
            "sub": "Key finding: where the visit peaks"
          },
          "Mapping the office experience as a scenario-based service blueprint, we found that guests first look at the artworks, technology and student work on display, and that this session takes the longest part of a visit apart from the meeting itself. In interviews with three VIPs, this session and the commemorative photo after meeting the President drew more satisfaction than expected. So the docent tour and photo-taking became the center of the experience, and the protocol work was split across three robots.",
          {
            "sub": "3. Concept development inspired by SKKU heritage"
          },
          "We drew inspiration from the historical artwork “The Prince’s Entrance Ceremony”, which depicts the six ceremonial stages the crown prince underwent when entering the state academy, Sungkyunkwan, during the Joseon Dynasty.",
          {
            "img": "/images/full/vip-concierge-robot-01.jpg"
          },
          {
            "list": [
              "Persona construction and robot deployment"
            ]
          },
          "Based on this narrative logic:",
          {
            "list": [
              "Visiting guests were framed as “crown princes”",
              "The President represented the “royal mentor”",
              "The service system—including the serving robots—became the attending “court servants”"
            ]
          },
          "”This cultural reinterpretation transformed the guest experience into a symbolic ceremonial journey.",
          "From this narrative structure, we derived three key personas in court servants—the Scholar, the Court Servant, and the Court Lady. These personas guided the interaction flow and ultimately informed the deployment of three serving robots.",
          "To accomplish this, we purchased three serving robots and initiated the development project. I directed the robotics lab’s software development, setting requirements from my experience analysis and design, and worked with an external manufacturer of hydraulic and industrial robots on the hardware.",
          {
            "img": "/images/full/vip-concierge-robot-02.jpg"
          },
          "Based on this framework, we designed the complete service system by defining each role and mapping all touchpoints within the President’s Office.",
          {
            "img": "/images/full/vip-concierge-robot-03.jpg"
          },
          {
            "img": "/images/full/vip-concierge-robot-04.jpg"
          },
          {
            "img": "/images/full/vip-concierge-robot-05.jpg"
          },
          {
            "img": "/images/full/vip-concierge-robot-06.jpg"
          },
          {
            "embed": "vip-robot-sim"
          },
          "Building on this service system, we collaborated with the Mechanical Engineering laboratory to program the serving robots. We scanned the President’s Office to map the full circulation paths and assigned functional behaviors to each route, enabling features such as photo-taking, guided explanations, and beverage service.",
          "In particular, we utilized the robot’s display to implement guided-tour videos, facial expressions, and AI-driven interaction capabilities.",
          {
            "sub": "4. Prototyping and testing what visitors feel"
          },
          "We built prototypes and tested them through observation and informal trials, asking what makes a robot feel like a docent, an attendant or a servant, and what feels too much or just right.",
          {
            "list": [
              "Leading in front or following behind changed whether visitors saw a robot as a docent or as an attendant, so we decided how the robots follow and set their speed for the mostly middle-aged and older VIPs.",
              "A bow made visitors feel more honored than speech alone.",
              "Eyes alone worked better than a full face for the display.",
              "We also tested how much dressing and painting (clothes, partial or full panel colors) and which voices and tones made each robot feel true to its role without overdoing it."
            ]
          },
          "These tests showed that people accept a robot more readily when its role and behavior fit a context they already understand."
        ]
      },
      {
        "heading": "RESULT",
        "body": [
          "Finally, we designed custom housings tailored to each robot’s concept.\nBuilt on these findings, all three robots are now deployed and running in the President’s Office. The secretarial staff report positive visitor responses, and the university has since held a demonstration for presidents of neighboring universities and alumni association VIPs.",
          {
            "img": "/images/full/vip-concierge-robot-07.jpg"
          }
        ]
      },
      {
        "heading": "Demo Video Production",
        "body": [
          {
            "yt": "4pqQrl6A43A"
          }
        ]
      },
      {
        "heading": "Welcome  & Guided Explanation",
        "body": [
          {
            "yt": "u4RHz6ZeIXc"
          }
        ]
      },
      {
        "heading": "Guided Explanation II",
        "body": [
          {
            "yt": "5lcx_BcId6I"
          }
        ]
      },
      {
        "heading": "Farewell Greeting",
        "body": [
          {
            "yt": "urNKcfTp65o"
          }
        ]
      },
      {
        "heading": "Photo Taking",
        "body": [
          {
            "yt": "MjpSlUX7tes"
          }
        ]
      }
    ]
  },
  {
    "slug": "manufacturing-worker-training-ai",
    "title": "Digital-twin service design for Labor-intensive manufacturing system",
    "org": "Co-research with a labmate, at a manufacturing partner in Weihai, China",
    "period": "2025 –",
    "location": "Weihai, China / Seoul, Korea",
    "phase": "AI-Driven",
    "domains": [
      "Robotics & AI",
      "Corporate Strategy"
    ],
    "images": [
      "/images/cards/manufacturing-worker-training-ai.jpg"
    ],
    "brief": "To build an AI persona–based digital simulation system for labor-intensive manufacturing environments where traditional digital-twin techniques are difficult to apply.",
    "role": "Persona Design",
    "outcome": [
      "In Progress"
    ],
    "sections": [
      {
        "heading": "GOAL",
        "body": [
          {
            "list": [
              "To model a digital AI-driven military unit by transforming real soldiers’ HR data—such as mission capabilities, physical performance, and assigned roles—into computational representations.",
              "To build a wargame simulation model by recreating actual military terrain in Unity and simulating friendly-force responses under assumed enemy attack scenarios.",
              "To further refine the system for real-world military application and ultimately distribute it as an AI defense solution."
            ]
          }
        ]
      },
      {
        "heading": "PROBLEM",
        "body": [
          "We conducted field collaboration with a factory in Weihai, China, which manufactures wire harnesses, a core component of automotive electronics.",
          "Wire-harness assembly is highly labor-intensive, and due to its manual, non-automatable nature, implementing a full digital twin is extremely challenging.",
          "Therefore, a new approach was needed: one that focuses on digitizing workers, not machines.",
          {
            "img": "/images/full/manufacturing-worker-training-ai-01.jpg"
          },
          {
            "img": "/images/full/manufacturing-worker-training-ai-02.jpg"
          },
          "The production process of wiring harness consists of four main stages:",
          {
            "list": [
              "Wire cutting",
              "Connector insertion",
              "Functional testing and error inspection",
              "Taping and final assembly"
            ]
          },
          "Each product involves 20+ connector types, and each stage requires a team of three workers. Lead time varies significantly depending on how worker teams are composed.",
          "We analyzed real operational data from factory workers, including:",
          {
            "list": [
              "Physical attributes (height, weight, body type, hand size)",
              "Gender",
              "Wage and family information",
              "Assigned production stage",
              "Working hours",
              "Output and performance metrics",
              "Defect rates"
            ]
          },
          "In our preliminary analysis, we found notable patterns—for example:",
          "In the connector-insertion stage, workers with smaller hands and smaller body frames tended to achieve higher output and better performance.",
          "Based on these attributes and performance patterns, we classified workers into distinct worker personas. These personas represent meaningful behavioral and performance groups that influence workflow efficiency.",
          "Using the defined worker personas, we are developing an AI persona–based HR simulation to determine:",
          {
            "list": [
              "Which personas should be assigned to each production stage",
              "Which combinations of personas yield the highest operational efficiency",
              "How team structures impact lead time, output, and error rates"
            ]
          }
        ]
      },
      {
        "heading": "RESULT",
        "body": [
          "(IN PROGRESS)",
          "We are currently reconstructing the factory workflow in Unity, creating a 3D environment that enables dynamic simulation of worker–process interactions.",
          "Once completed, the system will:",
          {
            "list": [
              "Identify the optimal persona combinations for each assembly stage",
              "Predict operational efficiency improvements when these combinations are applied",
              "Serve as a decision-support tool for worker assignment, new-hire placement, and performance management"
            ]
          },
          "Ultimately, this approach aims to create a human-centered digital twin model that enhances productivity in environments where automation is not possible.",
          {
            "img": "/images/full/manufacturing-worker-training-ai-03.jpg"
          },
          {
            "img": "/images/full/manufacturing-worker-training-ai-04.jpg"
          },
          {
            "img": "/images/full/manufacturing-worker-training-ai-05.jpg"
          },
          {
            "img": "/images/full/manufacturing-worker-training-ai-06.jpg"
          },
          {
            "img": "/images/full/manufacturing-worker-training-ai-07.jpg"
          },
          {
            "img": "/images/full/manufacturing-worker-training-ai-08.jpg"
          }
        ]
      }
    ]
  },
  {
    "slug": "wargame-simulation-project",
    "title": "Service Design for Military Wargame Simulations",
    "org": "ROKA",
    "period": "2022 – 2024",
    "location": "Injae, Korea",
    "phase": "AI-Driven",
    "domains": [
      "Military",
      "Robotics & AI"
    ],
    "images": [
      "/images/cards/wargame-simulation.jpg"
    ],
    "brief": "As an Forward Observation Officer, I experienced two GP operations during which I encountered North Korean provocations (artillery attacks, missile launches, and drone incursions). Also, as a HQ company commander, I planned and simulated military operations. These experiences underscored the critical importance of simulation for real-war situations, which is why I aim to develop an AI-driven military operation simulator.",
    "role": "Forward Observation Officer, HQ Company Commander, Persona modeling, System design",
    "outcome": [
      "(In progress) Developing AI-driven wartime simulation model"
    ],
    "sections": [
      {
        "heading": "GOAL",
        "body": [
          {
            "list": [
              "To model a digital AI-driven military unit by transforming real soldiers’ HR data—such as mission capabilities, physical performance, and assigned roles—into computational representations.",
              "To build a wargame simulation model by recreating actual military terrain in Unity and simulating friendly-force responses under assumed enemy attack scenarios.",
              "To further refine the system for real-world military application and ultimately distribute it as an AI defense solution."
            ]
          }
        ]
      },
      {
        "heading": "PROCESS",
        "body": [
          "During my service as a forward observer, I was deployed to a frontline Guard Post (GP) for operational missions. Initially, I tried to digitize the terrain data of forward areas, which had previously been informally understood through hand-drawn maps. This was intended to address the inconsistency in information delivery and comprehension caused by variations in map quality depending on the individual who created them.",
          "Using the TAS-1K artillery observation equipment, precise coordinates for each point were calculated and used to create accurate 2D visual materials that reflect distances and positions on a two-dimensional plane.",
          "Subsequently, all key elements—including enemy coordinates, targeting plans, anticipated enemy infiltration routes, and bypass routes—were diagrammed to create a comprehensive visual guidebook for use within the GP. (Due to security regulations, this guidebook cannot be taken outside the GP).",
          {
            "img": "/images/full/wargame-simulation-01.jpg"
          },
          "Next, the goal was to create a comprehensive manual covering peacetime, wartime, and provocation scenarios using service scenarios. Observation officers are required to have both the expertise of a firepower specialist and the command capabilities to oversee the entire GP in emergencies. However, after experiencing provocations from North Korea, it became evident that the materials handed down by predecessors lacked critical guidance on wartime response. To address this gap, I conducted interviews with 31 soldiers in the GP, categorized by their roles.",
          "Within the GP, roles such as sentry, situation monitor, observer, medic, and driver must function seamlessly like interlocking gears to ensure the success and sustainability of operations. However, due to the lack of clear regulations and reliance on oral transmission for handovers, inconsistencies in role interpretation often arose, even among soldiers performing the same tasks.",
          "To resolve this issue, service scenarios were developed for each role through repeated interviews. These were consolidated into a comprehensive, diagrammed manual covering all potential situations, including peacetime, wartime, and provocations. The manual also includes visualizations of operational plans and command structures within the division, response scenarios for provocations such as gunfire or artillery strikes (based on the location and origin of the attack), and contingency plans for equipment malfunctions."
        ]
      },
      {
        "heading": "RESULT",
        "body": [
          "Based on this experience, I was invited to by ROTC Central Association to deliver lectures to cadets yet to be commissioned, newly commissioned second lieutenants aspiring to field assignments, and mid-level officers newly assigned to forward areas.",
          {
            "img": "/images/full/wargame-simulation-02.jpg"
          },
          {
            "img": "/images/full/wargame-simulation-03.jpg"
          },
          {
            "img": "/images/full/wargame-simulation-04.jpg"
          },
          "During one of these lectures, I had the opportunity to meet the former Chief of Staff of the Army. We discussed the realities faced in forward areas and exchanged ideas on potential institutional improvements.",
          {
            "img": "/images/full/wargame-simulation-05.jpg"
          },
          "The discussion led to the following conclusion: Through multiple operational deployments, I accumulated substantial knowledge of military operations. These experiences made it clear to me that the outcome of an operation depends heavily on the capabilities of its commanders. Yet, in Korea, there are no tools that allow proper simulation of real operations, nor any system capable of reflecting the actual capabilities of one's own soldiers.",
          "Based on this gap, I began developing a new line of research. Just as I previously studied the soldier life cycle, I am now working on creating AI soldier personas using HR data collected at the time of enlistment. These personas will be continuously updated throughout a soldier’s service period—tracking changes in physical performance, personality traits, interpersonal dynamics, and role competency—to build a system capable of capturing an entire unit’s HR state in real time.",
          "Using this foundation, I am developing an AI-driven military wargame simulator that reconstructs real battlefield environments from terrain data and allows commanders to deploy their actual personnel profiles.",
          "This enables the simulation of real combat scenarios in multiple configurations and improves decision-making accuracy under wartime conditions."
        ]
      },
      {
        "heading": "Sample Image",
        "body": [
          {
            "img": "/images/full/wargame-simulation-06.jpg"
          },
          {
            "img": "/images/full/wargame-simulation-07.jpg"
          }
        ]
      }
    ]
  },
  {
    "slug": "samsung-ax-dashboard",
    "title": "Enterprise Demand Dashboard & AI Chatbot (AX Project)",
    "org": "Samsung Electronics · Digital Appliances Division",
    "period": "Jul. 2025 – Jul. 2026",
    "location": "Suwon, Korea",
    "phase": "AI-Driven",
    "domains": [
      "Corporate Strategy",
      "Robotics & AI"
    ],
    "brief": "Built a self-serve demand-intelligence tool solo, via vibe coding, reconciling data across CMI and every regional sales org for leadership decision-making.",
    "role": "Sole builder (vibe coding); cross-team data reconciliation",
    "outcome": [
      "Rolling 5-year-ahead demand projections through 2030, built on 2017–2025 GfK/Euromonitor/BSRIA historical data",
      "Prototype reviewed directly by sales leadership and executives"
    ],
    "sections": [
      {
        "heading": "Context",
        "body": [
          "I joined Samsung's Digital Appliances Division as a marketer, aiming for early-stage product planning — but was routed into Consumer Market Insight because of my data science background. Within CMI, I ended up on the Business Analysis side, aggregating GfK/Euromonitor/BSRIA data into rolling demand projections by product and country — work that's normally closer to a sales function, but landed on me anyway."
        ]
      },
      {
        "heading": "What I built",
        "body": [
          "Rather than requesting an engineering or design build, I built the dashboard and an accompanying AI chatbot myself, using AI-assisted (vibe) coding — aggregating and reconciling demand data across CMI and the different sales organizations (retail, subscription, online, B2B) plus regional sales (RPM), and giving leadership self-serve access instead of one-off requests. I presented the working prototype to sales leadership and executives for evaluation."
        ]
      }
    ]
  },
  {
    "slug": "samsung-bixby-cooking-assistant",
    "title": "Bixby-Powered Cooking Assistant for Screen-Based Appliances",
    "org": "Samsung Electronics · Digital Appliances Division",
    "period": "Jul. 2025 – Jul. 2026",
    "location": "Suwon, Korea",
    "phase": "AI-Driven",
    "domains": [
      "Corporate Strategy",
      "Robotics & AI"
    ],
    "brief": "Found the real reason a screen-based fridge wasn't earning its screen, and proposed a hands-free voice service instead — since adopted as an official product initiative.",
    "role": "Concept design & proposal",
    "outcome": [
      "Adopted as an official product-development initiative for Family Hub refrigerators"
    ],
    "sections": [
      {
        "heading": "Insight",
        "body": [
          "A new-hire product-concept assignment asked: what is the screen on a Family Hub fridge actually for? Watching how people cook answered it — while chopping or stirring, people usually have their backs to the fridge and barely look at its screen at all."
        ]
      },
      {
        "heading": "Proposal",
        "body": [
          "I proposed a Bixby-powered cooking assistant: register a recipe on the fridge, and it becomes a voice-driven cooking companion that walks you through the next step hands-free, even with your back turned and hands full. It got noticed by a company executive and was adopted as an official product-development initiative — I wasn't involved in the later implementation."
        ]
      }
    ]
  }
];

export const allDomains: Domain[] = [
  "Disability & Healthcare",
  "Retail & Consumer",
  "Public Sector",
  "Corporate Strategy",
  "Military",
  "Startup & Venture",
  "Robotics & AI",
];

export const allPhases: Phase[] = ["Basic", "Data-Driven", "AI-Driven"];
