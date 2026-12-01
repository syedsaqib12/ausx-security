import Link from 'next/link';
import Icon from './Icon';

/**
 * The fixed "Book a site inspection" tab.
 *
 * It is all that remains of the old right-hand rail: the column of contact
 * icons and the chat button have both been removed at the client's request.
 * Every contact channel still lives in the top strip, the header and the
 * footer; this is the one standing call to action.
 *
 * On a wide screen it is a vertical tab on the edge, out of the content's
 * way. Under 1180px there is no room beside the content, so it becomes a
 * pill in the bottom corner instead of disappearing.
 */
export default function SideRail() {
  return (
    <Link className="booktab" href="/contact/#enquiry">
      <Icon name="event" size={16} />
      <span>Book a site inspection</span>
    </Link>
  );
}
