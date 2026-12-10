import { Injectable } from '@angular/core';
import { BannerItem } from '../models/banner-item.model';
import { ContactDetail } from '../models/contact-detail.model';
import { CoverageArea } from '../models/coverage-area.model';
import { IncidentStep } from '../models/incident-step.model';
import { SiteMedia } from '../models/media-item.model';
import { NavLink } from '../models/nav-link.model';
import { PartnerItem } from '../models/partner-item.model';
import { ServiceItem } from '../models/service-item.model';

/**
 * Local mock data. Everything the pages display lives here so the
 * components stay presentational. Swap for an HTTP service later without
 * touching any template.
 */
@Injectable({ providedIn: 'root' })
export class SurveillanceDataService {
  readonly address = '206 Witbosdaal, Randfontein Ext 7';
  readonly serviceAreaBadge = 'Serving Randfontein, Carletonville & Westonaria';

  readonly media: SiteMedia = {
    homeHero: {
      src: 'images/photos/home-hero.webp',
      alt: 'AWR boardroom with a wall screen reading Keeping Randfontein Safe, 24/7',
      width: 1208,
      height: 1601,
      position: 'center 15%',
    },
    servicesHero: {
      src: 'images/photos/services-hero.webp',
      alt: 'AWR control room operators in uniform watching a wall of camera feeds',
      width: 1600,
      height: 1066,
      position: 'center 40%',
    },
    contactHero: {
      src: 'images/photos/contact-hero.webp',
      alt: 'Three AWR team members standing in front of the control room monitors',
      width: 1599,
      height: 1066,
      position: 'center 35%',
    },
    controlRoom: {
      src: 'images/photos/control-room.webp',
      alt: 'The AWR control room with screens for Randfontein SAPS, Netcare 911 and the municipality',
      width: 1400,
      height: 933,
    },
    nightShift: {
      src: 'images/photos/night-shift.webp',
      alt: 'Night shift operators monitoring camera feeds in the AWR control room',
      width: 1400,
      height: 933,
    },
    coverage: {
      src: 'images/photos/coverage-areas.webp',
      alt: 'AWR control room with Randfontein street cameras and an area map',
      width: 1400,
      height: 933,
      position: 'center 60%',
    },
    partnership: {
      src: 'images/photos/partnership.webp',
      alt: 'AWR and partner representatives shaking hands around a boardroom table',
      width: 1208,
      height: 1601,
      position: 'center 55%',
    },
  };

  readonly navLinks: readonly NavLink[] = [
    { label: 'Home', path: '/home' },
    { label: 'Services', path: '/services' },
    { label: 'Contact Us', path: '/contact' },
  ];

  readonly partners: readonly PartnerItem[] = [
    { id: 'saps', name: 'SAPS', icon: 'star', accent: '#C9A227' },
    { id: 'municipality', name: 'Randfontein Municipality', icon: 'building', accent: '#1D6FD8' },
    { id: 'fire', name: 'Fire Department', icon: 'flame', accent: '#D6322B' },
    { id: 'traffic', name: 'Traffic Department', icon: 'traffic', accent: '#C9A227' },
    { id: 'netcare', name: 'Netcare 911', icon: 'phone', accent: '#D6322B' },
    { id: 'robinson', name: 'Robinson Private Hospital', icon: 'cross', accent: '#D6322B' },
  ];

  readonly capabilities: readonly string[] = [
    'LPR Systems & Street Cameras',
    'Residential Cameras',
    'Farm Coverage',
    'Guard Patrol Monitoring',
    'Bookings for Other Companies',
  ];

  readonly coverageAreas: readonly CoverageArea[] = [
    { id: 'old-toekomsrus', name: 'Old Toekomsrus', column: 1 },
    { id: 'toekomsrus-8', name: 'Toekomsrus Ext 2 & 8', column: 1 },
    { id: 'aureus', name: 'Aureus', column: 1 },
    { id: 'cbd', name: 'Randfontein CBD', column: 1 },
    { id: 'westergloor', name: 'Westergloor', column: 1 },
    { id: 'randgate', name: 'Randgate', column: 1 },
    { id: 'witbodaal', name: 'Witbodaal', column: 2 },
    { id: 'afri-village', name: 'Afri Village', column: 2 },
    { id: 'greenhills', name: 'Greenhills', column: 2 },
    { id: 'homelake', name: 'Homelake', column: 2 },
    { id: 'mothlakeng', name: 'Mothlakeng', column: 2 },
  ];

  readonly services: readonly ServiceItem[] = [
    { id: 'cctv', title: 'CCTV Monitoring & Surveillance', icon: 'dome-camera' },
    { id: 'lpr', title: 'LPR Systems (Number Plate Recognition)', icon: 'monitor', plateText: 'ABC 123 • GP' },
    { id: 'cameras', title: 'Street & Residential Cameras', icon: 'bullet-camera' },
    { id: 'incidents', title: 'Incident Monitoring & Notifications', icon: 'shield-check' },
    { id: 'patrol', title: 'Guard Patrol Monitoring', icon: 'patrol' },
    { id: 'farm', title: 'Farm Coverage', icon: 'tractor' },
  ];

  readonly incidentSteps: readonly IncidentStep[] = [
    { order: 1, title: 'Monitor', description: 'Detect suspicious activity or incidents.' },
    { order: 2, title: 'Notify', description: 'Alert the relevant Security Service Providers and necessary services.' },
    { order: 3, title: 'Coordinate', description: 'Ensure the proper response team is informed and attends.' },
  ];

  readonly partnerships: readonly string[] = [
    'Randfontein SAPS',
    'Randfontein Municipality',
    'Randfontein Emergency Services (Including Fire & Traffic Departments)',
    'Robinson Private Hospital',
    'Netcare 911',
    'and many more...',
  ];

  readonly contactDetails: readonly ContactDetail[] = [
    { id: 'address', icon: 'pin', title: 'Our Address', lines: ['206 Witbosdaal', 'Randfontein Ext 7'] },
    { id: 'call', icon: 'phone', title: 'Call Us', lines: ['063 964 7922'], href: 'tel:+27639647922' },
    {
      id: 'touch',
      icon: 'message',
      title: 'Get in Touch',
      lines: ['We are here to help.', 'Contact us for any queries or assistance.'],
    },
    {
      id: 'areas',
      icon: 'shield',
      title: 'Service Areas',
      lines: ['Randfontein, Carletonville, Westonaria and surrounding areas.'],
    },
  ];

  readonly registrationItems: readonly BannerItem[] = [
    { icon: 'shield-check', label: 'PSIRA Registered' },
    { icon: 'users', label: 'B-BBEE Registered' },
    { icon: 'pin', label: this.address },
  ];
}
