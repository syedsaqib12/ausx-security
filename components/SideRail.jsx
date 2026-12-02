import Link from 'next/link';
import Icon from './Icon';

/**
 * The fixed "Get a free quote" tab.
 *
 * It used to read "Book a site inspection". That offer is still on the page —
 * it is the second button in the closing band on every page — but the
 * standing tab now asks for the thing most visitors came for. The class name
 * is still .booktab; it is the same tab doing the same job.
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
      {/* A calendar belonged to "book an inspection"; a quote is something
          you send for, so the glyph follows the words. */}
      <Icon name="mail" size={16} />
      <span>Get a free quote</span>
    </Link>
  );
}
