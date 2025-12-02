export type Language = 'en' | 'ar';

export interface ContentSection {
  title: string;
  subtitle?: string;
  description?: string;
  cta?: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: string;
}

export interface Translations {
  nav: {
    home: string;
    about: string;
    services: string;
    contact: string;
  };
  hero: ContentSection;
  about: ContentSection & { vision: string; mission: string };
  services: {
    title: string;
    subtitle: string;
    items: ServiceItem[];
  };
  contact: {
    title: string;
    subtitle: string;
    form: {
      name: string;
      email: string;
      message: string;
      submit: string;
    };
    address: string;
    phone: string;
    email: string;
  };
  footer: {
    rights: string;
    privacy: string;
    terms: string;
  };
}
