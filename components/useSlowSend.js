'use client';

import { useEffect, useState } from 'react';

/**
 * True once a send has been running longer than `after` ms.
 *
 * The relay the forms post to takes several seconds to answer even a trivial
 * request (measured 3 to 5 seconds), and longer for a real one. A spinner alone
 * looks like a hang after that long, so past this point the form says what is
 * happening and asks the visitor to stay put.
 */
export default function useSlowSend(busy, after = 4000) {
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    if (!busy) {
      setSlow(false);
      return undefined;
    }
    const t = setTimeout(() => setSlow(true), after);
    return () => clearTimeout(t);
  }, [busy, after]);

  return slow;
}
