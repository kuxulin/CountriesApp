import Holiday from './holiday';

export default interface Country {
  name: string;
  countryCode: string;
  holidays: Holiday[];
}
