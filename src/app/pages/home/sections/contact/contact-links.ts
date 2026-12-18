import { PROFILE } from '../../../../data/profile.data';

const body = (name: string, message: string): string => encodeURIComponent(`${message.trim()}\n\n${name.trim()}`);

export const whatsappUrl = (name: string, message: string): string => `${PROFILE.whatsappUrl}?text=${body(name, message)}`;

export const emailUrl = (name: string, message: string): string =>
  `mailto:${PROFILE.email}?subject=${encodeURIComponent(`Message de ${name.trim()}, depuis le portfolio`)}&body=${body(name, message)}`;
