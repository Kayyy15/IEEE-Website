/**
 * Structured data for IEEE PCE Executive Council editions.
 *
 * To add missing 2026-27 member photos or group slideshow images later:
 * 1. Place the image file under ../static/team26/ (or ../static/Slideshow26/).
 * 2. Update the corresponding `photo` path or `slides` array below.
 */
window.COUNCIL_EDITIONS = {
  "2026": {
    label: "2026–27",
    title: "Executive Council 2026–27",
    slides: [
      // Add 2026-27 council group photographs here when available, e.g.:
      // { src: "../static/Slideshow26/group1.jpg", alt: "IEEE PCE Council 2026–27 Group Photo" }
    ],
    placeholderTitle: "IEEE PCE Council 2026–27",
    placeholderSubtitle: "Official group photograph will be updated soon",
    teams: [
      {
        id: "core-council",
        name: "Core Council",
        tag: "// 01_CORE_COUNCIL",
        members: [
          {
            name: "Ajinkya Katke",
            designation: "Chairperson",
            photo: "../static/team25/img (14).JPG",
            linkedin: "https://www.linkedin.com/in/ajinkya-katke-008b38294"
          },
          {
            name: "Jahnvi Kadam",
            designation: "Vice Chairperson",
            photo: "../static/team26/janhavi-kadam.jpg",
            linkedin: "https://www.linkedin.com/in/janhavi-kadam-a35bb3383"
          },
          {
            name: "Vishwaneel Vhatkar",
            designation: "Secretary",
            photo: "../static/team25/img (9).JPG",
            linkedin: "https://www.linkedin.com/in/vishwaneel-vhatkar"
          },
          {
            name: "Sarthak Singh",
            designation: "Vice Secretary",
            photo: "../static/team26/sarthak-singh.jpg",
            linkedin: "https://linkedin.com/in/sarthak-singh-55354433b"
          },
          {
            name: "Suhani Chandel",
            designation: "Treasurer",
            photo: "../static/team25/img (21).JPG",
            linkedin: ""
          },
          {
            name: "ShyamKrishna R",
            designation: "Joint Treasurer",
            photo: "../static/team26/shyamkrishna-r.jpg",
            linkedin: "https://www.linkedin.com/in/shyamkrishna-r-49969336b"
          }
        ]
      },
      {
        id: "technical-team",
        name: "Technical Team",
        tag: "// 02_TECHNICAL_TEAM",
        members: [
          {
            name: "Disha Shelar",
            designation: "Technical Head",
            photo: "../static/team25/img (16).JPG",
            linkedin: "https://www.linkedin.com/in/disha-shelar-0528a5291"
          },
          {
            name: "Kirti Nair",
            designation: "Joint Technical Head",
            photo: "../static/team26/kirti-nair.jpg",
            linkedin: "https://www.linkedin.com/in/kirti-nair-4909553b7"
          },
          {
            name: "Harmeet Sandhu",
            designation: "Webmaster",
            photo: "../static/team26/harmeet-sandhu.jpg",
            linkedin: "https://www.linkedin.com/in/harmeet-kaur-sandhu-a0510b3a1"
          }
        ]
      },
      {
        id: "content-team",
        name: "Content Team",
        tag: "// 03_CONTENT_TEAM",
        members: [
          {
            name: "Gargee Phansekar",
            designation: "Content Head",
            photo: "../static/team25/img (7).JPG",
            linkedin: "https://www.linkedin.com/in/gargee-phansekar-662951371"
          },
          {
            name: "Swapnil Gaikwad",
            designation: "Joint Content Head",
            photo: "../static/team26/swapnil-gaikwad.jpg",
            linkedin: ""
          }
        ]
      },
      {
        id: "events-team",
        name: "Events Team",
        tag: "// 04_EVENTS_TEAM",
        members: [
          {
            name: "Swastik Thanekar",
            designation: "Events Head",
            photo: "../static/team25/img (13).JPG",
            linkedin: "https://www.linkedin.com/in/swastik-thanekar"
          },
          {
            name: "Siddhesh Shinde",
            designation: "Joint Events Head",
            photo: "../static/team26/siddhesh-shinde.jpg",
            linkedin: "https://www.linkedin.com/in/siddhesh-shinde-063b35432"
          }
        ]
      },
      {
        id: "publicity-team",
        name: "Publicity Team",
        tag: "// 05_PUBLICITY_TEAM",
        members: [
          {
            name: "Aadhya Shetty",
            designation: "Publicity Head",
            photo: "../static/team26/aadhya-shetty.jpg",
            linkedin: "https://www.linkedin.com/in/adhya-shetty2007"
          },
          {
            name: "Daksh Kale",
            designation: "Joint Publicity Head",
            photo: "../static/team26/daksh-kale.jpg",
            linkedin: ""
          }
        ]
      },
      {
        id: "graphics-team",
        name: "Graphics Team",
        tag: "// 06_GRAPHICS_TEAM",
        members: [
          {
            name: "Aftab Farooqi",
            designation: "Graphics Head",
            photo: null,
            linkedin: ""
          },
          {
            name: "Jagriti Prasad",
            designation: "Joint Graphics Head",
            photo: "../static/team26/jagriti-prasad.jpg",
            linkedin: "https://www.linkedin.com/in/jagriti-prasad"
          }
        ]
      },
      {
        id: "smc-team",
        name: "SMC Team",
        tag: "// 07_SMC_TEAM",
        members: [
          {
            name: "Vikas Maharana",
            designation: "SMC Head",
            photo: null,
            linkedin: ""
          }
        ]
      },
      {
        id: "other-positions",
        name: "Other Official Positions",
        tag: "// 08_SPECIAL_APPOINTMENT",
        members: [
          {
            name: "Mayank Lakum",
            designation: "Extreme Ambassador",
            photo: null,
            linkedin: ""
          },
          {
            name: "Ishwari Chaudhri",
            designation: "",
            photo: "../static/team26/ishwari-chaudhri.jpg",
            linkedin: "https://www.linkedin.com/in/ishwari-chaudhari-7b5874406"
          }
        ]
      }
    ]
  },
  "2025": {
    label: "2025–26",
    slides: [
      { src: "../static/Slideshow/Slideshow1.jpeg", alt: "IEEE PCE Council Group Photo 1" },
      { src: "../static/Slideshow/Slideshow2.jpeg", alt: "IEEE PCE Council Group Photo 2" },
      { src: "../static/Slideshow/Slideshow3.jpeg", alt: "IEEE PCE Council Group Photo 3" },
      { src: "../static/Slideshow/Slideshow4.jpeg", alt: "IEEE PCE Council Group Photo 4" },
      { src: "../static/Slideshow/Slideshow5.jpeg", alt: "IEEE PCE Council Group Photo 5" },
      { src: "../static/Slideshow/Slideshow6.jpeg", alt: "IEEE PCE Council Group Photo 6" }
    ]
  },
  "2024": {
    label: "2024–25",
    slides: [
      { src: "../static/Slideshow/Slideshow1.jpeg", alt: "IEEE PCE Council Group Photo 1" },
      { src: "../static/Slideshow/Slideshow2.jpeg", alt: "IEEE PCE Council Group Photo 2" },
      { src: "../static/Slideshow/Slideshow3.jpeg", alt: "IEEE PCE Council Group Photo 3" },
      { src: "../static/Slideshow/Slideshow4.jpeg", alt: "IEEE PCE Council Group Photo 4" },
      { src: "../static/Slideshow/Slideshow5.jpeg", alt: "IEEE PCE Council Group Photo 5" },
      { src: "../static/Slideshow/Slideshow6.jpeg", alt: "IEEE PCE Council Group Photo 6" }
    ]
  }
};
