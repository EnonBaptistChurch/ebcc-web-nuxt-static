import type { NavItem } from '~/types/NavItem';

export const imNewSection :NavItem =
{
  title: "I'm New",
  link: "/im-new/",
  submenu: [
    { link: "/faq/", title: "FAQs" },
  ],
  submenuOpen: false
};
export const aboutSection :NavItem =
{
  title: "About Us",
  link: "/about/",
  submenu: [
    { link: "/about/what-we-believe/", title: "What We Believe" },
    { link: "/about/leaders/", title: "Leadership" },
    { link: "/about/church-history/", title: "Church History" },
    { link: "/about/pastors-message/", title: "Pastor's Message" },
    { link: "/faq/", title: "FAQs" },
  ],
  submenuOpen: false
}
export const whatsonSection: NavItem = {
  title: 'What\'s on',
  submenu: [
    { link: "/whats-on/sunday-services/", title: "Sunday Services" },
    { link: "/whats-on/bible-study/", title: "Bible Study" },
    { link: "/whats-on/monthly-small-groups/", title: "Monthly Small Groups" },
    { link: "/whats-on/sunday-club/", title: "Sunday Club" },
    { link: "/whats-on/mens-meetings/", title: "Men's Meetings" },
    { link: "/whats-on/ladies-meetings/", title: "Ladies Meetings" },
    { link: "/whats-on/quarterly-online-prayer-meeting/", title: "Quarterly Online Prayer Meeting" },
    
    { link: "/whats-on/youth/", title: "Discoverers (11-16s)" },
    { link: "/whats-on/first-steps/", title: "First Steps" },
  { link: "/whats-on/coffee-morning/", title: "Coffee Morning"}
  ],
  link: "/whats-on/",
  submenuOpen:false
};

export const whatsaChristianSection: NavItem = {
  title: 'What Is A Christian?',
  submenu:[
    { link: "/what-is-a-christian/becoming-a-christian/", title: "Becoming a Christian" },
    { link: "/what-is-a-christian/stop-trying-and-start-trusting/", title: "Stop Trying and Start Trusting" }
  ],
  link:"/what-is-a-christian/becoming-a-christian/",
  submenuOpen:false
};
  
  const testimonySection: NavItem = {
  title: 'Testimonies',
  submenu: [
    { link: "/testimonies/graham-trice/", title: "Graham Trice" },
    { link: "/testimonies/georgina-newton/", title: "Georgina Newton" },
    { link: "/testimonies/patrick-nkala/", title: "Patrick Nkala" },
    { link: "/testimonies/simon-asante/", title: "Simon Asante" },
  ],
  link:"/testimonies/",
  submenuOpen:false
};
export const linksSection: NavItem ={ 
  title:"Links", link: "/links/mission-and-christian-organisations/",
  // submenu: [
  //   { link: "/links/mission-and-christian-organisations", title: "Missionary and Christian Organisation" },
  // ],
  submenuOpen:false
}

export const sermonSection: NavItem ={ title:"Sermons", link: "/sermons/" }
export const findUsSection: NavItem ={ title:"Find Us", link: "/find-us/" }
export const contactSection: NavItem ={ title:"Contact Us", link: "/contact-us/" }

const navItems: NavItem[] = [
  imNewSection,
  aboutSection,
  whatsonSection,
  whatsaChristianSection,
  testimonySection,
  linksSection,
  sermonSection,
  findUsSection,
  contactSection
];

export default navItems;
