import { Translations } from './types';

export const CONTENT: Record<'en' | 'ar', Translations> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About Us',
      services: 'Services',
      contact: 'Contact',
    },
    hero: {
      title: 'Innovating for the Future of Saudi Arabia',
      subtitle: 'Axion delivers cutting-edge contracting and technology solutions aligned with Vision 2030.',
      cta: 'Explore Our Services',
    },
    about: {
      title: 'About Axion',
      subtitle: 'Building Foundations, Empowering Growth',
      description: 'Established with a commitment to excellence, Axion has grown into a premier partner for commercial contracting and advanced technology integration. We bridge the gap between traditional reliability and modern innovation.',
      vision: 'To be the leading catalyst for infrastructure and technological advancement in the Kingdom.',
      mission: 'Delivering sustainable, high-quality projects through expertise, integrity, and innovation.',
    },
    services: {
      title: 'Our Expertise',
      subtitle: 'Comprehensive solutions tailored to your enterprise needs',
      items: [
        {
          title: 'General Contracting',
          description: 'End-to-end construction and infrastructure development services managed by certified experts.',
          icon: 'building',
        },
        {
          title: 'Technology Integration',
          description: 'Smart building solutions, IoT implementation, and digital transformation consultancy.',
          icon: 'cpu',
        },
        {
          title: 'Project Management',
          description: 'Rigorous planning, execution, and monitoring to ensure timely project delivery.',
          icon: 'briefcase',
        },
        {
          title: 'Maintenance & Operations',
          description: 'Lifecycle support to ensure facility longevity and operational efficiency.',
          icon: 'settings',
        },
      ],
    },
    contact: {
      title: 'Get in Touch',
      subtitle: 'Ready to start your next project? Contact our team today.',
      form: {
        name: 'Full Name',
        email: 'Email Address',
        message: 'Your Message',
        submit: 'Send Message',
      },
      address: 'King Fahd Road, Olaya District, Riyadh 12211, Saudi Arabia',
      phone: '+966 50 348 5621',
      email: 'info@axioneu.com',
    },
    footer: {
      rights: '© 2024 Axioneu.com, All rights reserved.',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
    },
    
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      about: 'من نحن',
      services: 'خدماتنا',
      contact: 'اتصل بنا',
    },
    hero: {
      title: 'نبتكر لمستقبل المملكة',
      subtitle: 'تقدم أكسيون حلول المقاولات والتقنية المتطورة بما يتماشى مع رؤية 2030.',
      cta: 'استكشف خدماتنا',
    },
    about: {
      title: 'عن أكسيون',
      subtitle: 'نبني الأسس، نمكن النمو',
      description: 'تأسست أكسيون بالتزام راسخ بالتميز، لتصبح شريكاً رائداً في المقاولات التجارية وتكامل التقنيات المتقدمة. نحن نجسد الجسر بين الموثوقية التقليدية والابتكار الحديث.',
      vision: 'أن نكون المحفز الرائد لتطوير البنية التحتية والتقدم التقني في المملكة.',
      mission: 'تقديم مشاريع مستدامة وعالية الجودة من خلال الخبرة والنزاهة والابتكار.',
    },
    services: {
      title: 'خبراتنا',
      subtitle: 'حلول شاملة مصممة خصيصاً لاحتياجات مؤسستك',
      items: [
        {
          title: 'المقاولات العامة',
          description: 'خدمات البناء وتطوير البنية التحتية المتكاملة بإدارة خبراء معتمدين.',
          icon: 'building',
        },
        {
          title: 'التكامل التقني',
          description: 'حلول المباني الذكية، وتطبيقات إنترنت الأشياء، واستشارات التحول الرقمي.',
          icon: 'cpu',
        },
        {
          title: 'إدارة المشاريع',
          description: 'تخطيط دقيق وتنفيذ ومراقبة لضمان تسليم المشاريع في الوقت المحدد.',
          icon: 'briefcase',
        },
        {
          title: 'التشغيل والصيانة',
          description: 'دعم دورة الحياة لضمان طول عمر المنشأة وكفاءتها التشغيلية.',
          icon: 'settings',
        },
      ],
    },
    contact: {
      title: 'تواصل معنا',
      subtitle: 'هل أنت مستعد لبدء مشروعك القادم؟ تواصل مع فريقنا اليوم.',
      form: {
        name: 'الاسم الكامل',
        email: 'البريد الإلكتروني',
        message: 'رسالتك',
        submit: 'إرسال الرسالة',
      },
      address: 'طريق الملك فهد، حي العليا، الرياض 12211، المملكة العربية السعودية',
      phone: '+966 50 348 5621',
      email: 'info@axioneu.com',
    },
    footer: {
      rights: '© 2024 Axioneu.com, جميع الحقوق محفوظة للشركة.',
      privacy: 'سياسة الخصوصية',
      terms: 'شروط الخدمة',
    },
    
  },
};
