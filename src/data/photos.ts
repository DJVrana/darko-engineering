// Photos from practice shown on the service pages ("Iz prakse"). Files live in public/foto/:
// <name>.webp (full size, for the enlarged view) and <name>-s.webp (slideshow size).
// Captions describe only what is visible; no client names.
import type { ServiceKey } from './services';
import type { Lang } from '../i18n/config';

export interface Photo { name: string; w: number; h: number; cap: Record<Lang, string> }

export const photos: Partial<Record<ServiceKey, Photo[]>> = {
  ats: [
    { name: 'ats-1', w: 1500, h: 2576, cap: {
      hr: 'Dva zračna prekidača ABB SACE Emax 2 s upravljačkim uređajem za automatsko prebacivanje napajanja',
      de: 'Zwei ABB SACE Emax 2 Leistungsschalter mit Steuergerät für die automatische Netzumschaltung',
      en: 'Two ABB SACE Emax 2 air circuit breakers with an automatic transfer controller' } },
    { name: 'ats-2', w: 1238, h: 2576, cap: {
      hr: 'Ormar automatike prebacivanja s dva motorizirana prekidača (Q1, Q2) i upravljačkim uređajem',
      de: 'Umschaltschrank mit zwei motorisierten Leistungsschaltern (Q1, Q2) und Steuergerät',
      en: 'Transfer switch cabinet with two motorised breakers (Q1, Q2) and a controller' } },
  ],
  bms: [
    { name: 'bms-1', w: 2576, h: 1923, cap: {
      hr: 'Siemens Desigo PXC7 i PXC5 s TX-I/O modulima u ormaru automatizacije zgrade',
      de: 'Siemens Desigo PXC7 und PXC5 mit TX-I/O-Modulen im Gebäudeautomationsschrank',
      en: 'Siemens Desigo PXC7 and PXC5 with TX-I/O modules in a building automation cabinet' } },
    { name: 'bms-2', w: 2576, h: 1717, cap: {
      hr: 'Loytec L-INX automatizacijski poslužitelj s I/O modulom, KNX i DALI sučeljem',
      de: 'Loytec L-INX Automation Server mit I/O-Modul, KNX- und DALI-Schnittstelle',
      en: 'Loytec L-INX automation server with I/O module, KNX and DALI interfaces' } },
  ],
  pwr: [
    { name: 'pwr-1', w: 2428, h: 2576, cap: {
      hr: 'Bakreni sabirnički sustav glavnog razvodnog ormara',
      de: 'Kupfer-Sammelschienensystem einer Hauptverteilung',
      en: 'Copper busbar system of a main distribution board' } },
    { name: 'pwr-2', w: 2576, h: 1932, cap: {
      hr: 'Sabirnice i strujni mjerni transformator na izvodu zračnog prekidača',
      de: 'Sammelschienen und Stromwandler am Abgang eines Leistungsschalters',
      en: 'Busbars and a current transformer on an air circuit breaker feeder' } },
  ],
  knx: [
    { name: 'knx-1', w: 2576, h: 1658, cap: {
      hr: 'KNX razdjelnik: ABB i-bus aktori, napajanja i IP routeri te Zennio aktori za ventilokonvektore',
      de: 'KNX-Verteiler: ABB i-bus Aktoren, Spannungsversorgungen und IP-Router sowie Zennio Fan-Coil-Aktoren',
      en: 'KNX board: ABB i-bus actuators, power supplies and IP routers, plus Zennio fan coil actuators' } },
  ],
  pfc: [
    { name: 'pfc-1', w: 1582, h: 2576, cap: {
      hr: 'Ormar kompenzacije jalove snage: šest stupnjeva s osiguračima, sklopnicima i kondenzatorima',
      de: 'Blindleistungskompensation: sechs Stufen mit Sicherungen, Schützen und Kondensatoren',
      en: 'Power factor correction cabinet: six steps with fuses, contactors and capacitors' } },
  ],
  relay: [
    { name: 'relay-1', w: 2576, h: 1440, cap: {
      hr: 'Siemens LOGO! s modulima za proširenje digitalnih i analognih izlaza',
      de: 'Siemens LOGO! mit Erweiterungsmodulen für digitale und analoge Ausgänge',
      en: 'Siemens LOGO! with expansion modules for digital and analog outputs' } },
  ],
  ind: [
    { name: 'ind-1', w: 2576, h: 1932, cap: {
      hr: 'Siemens SIMATIC S7-1500 s I/O modulima',
      de: 'Siemens SIMATIC S7-1500 mit E/A-Modulen',
      en: 'Siemens SIMATIC S7-1500 with I/O modules' } },
    { name: 'ind-2', w: 2576, h: 1563, cap: {
      hr: 'Frekvencijski pretvarači Danfoss VLT AutomationDrive i servo regulator',
      de: 'Frequenzumrichter Danfoss VLT AutomationDrive und Servoregler',
      en: 'Danfoss VLT AutomationDrive frequency converters and a servo drive' } },
    { name: 'ind-3', w: 2576, h: 1932, cap: {
      hr: 'Opto 22 SNAP PAC sustav s velikim brojem ulaznih i izlaznih modula',
      de: 'Opto 22 SNAP PAC System mit einer großen Zahl von E/A-Modulen',
      en: 'Opto 22 SNAP PAC system with a large number of I/O modules' } },
    { name: 'ind-4', w: 1984, h: 1488, cap: {
      hr: 'GE Fanuc VersaMax PLC s digitalnim i analognim modulima',
      de: 'GE Fanuc VersaMax SPS mit digitalen und analogen Modulen',
      en: 'GE Fanuc VersaMax PLC with digital and analog modules' } },
  ],
};
