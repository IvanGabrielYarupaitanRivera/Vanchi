export const WHATSAPP_PHONE = '+51 985 942 670';

export const WHATSAPP_URL =
	'https://api.whatsapp.com/send/?phone=51985942670&text=Hola%20Vanchi,%20quiero%20conversar%20sobre%20un%20empleado%20digital%20para%20mi%20empresa.';

export const CONTACT_EMAIL = 'ivangyr321@gmail.com';

export const SOCIAL_LINKS = [
	{ label: 'LinkedIn', href: 'https://linkedin.com/in/ivan-yarupaitan-rivera' },
	{ label: 'YouTube', href: 'https://youtube.com/@VanchiDev' },
	{ label: 'Instagram', href: 'https://instagram.com/vanchi.dev' },
	{ label: 'GitHub', href: 'https://github.com/IvanGabrielYarupaitanRivera' }
] as const;

/** Enlace de WhatsApp con un mensaje propio, listo para que la persona lo revise y lo envíe. */
export const whatsappUrlWith = (message: string) =>
	`https://api.whatsapp.com/send/?phone=${WHATSAPP_PHONE.replace(/\D/g, '')}&text=${encodeURIComponent(message)}` as const;
