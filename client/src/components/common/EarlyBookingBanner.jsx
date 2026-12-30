import { publicAsset } from '../../utils/pathHelpers';

// The early booking offer picture, zoomed slightly so its plain cream border is hidden.
// To change the offer, replace the picture and update the alt text to match its wording.
const EarlyBookingBanner = ({ loading = 'lazy' }) => (
  <span className="block aspect-[1151/583] overflow-hidden">
    <img
      src={publicAsset('/images/early-booking-discount.jpg')}
      alt="Cleaning Duck Australia early booking discount. Book ahead, save more! Get discounts up to 10%."
      width="1280"
      height="753"
      loading={loading}
      className="h-full w-full scale-[1.115] object-cover"
    />
  </span>
);

export default EarlyBookingBanner;
