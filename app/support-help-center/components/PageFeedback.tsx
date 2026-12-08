"use client";

import { useState } from "react";

/** Local-only "was this helpful?" prompt — nothing is sent anywhere yet. */
export default function PageFeedback() {
  const [answer, setAnswer] = useState<"yes" | "no" | null>(null);

  return (
    <div className="fb">
      {answer ? (
        <output aria-live="polite">
          {answer === "yes"
            ? "Thanks — glad it helped."
            : "Thanks for telling us. If you still need help, contact support below."}
        </output>
      ) : (
        <>
          <span id="fb-q">Was this page helpful?</span>
          <div role="group" aria-labelledby="fb-q">
            <button type="button" onClick={() => setAnswer("yes")}>Yes</button>
            <button type="button" onClick={() => setAnswer("no")}>No</button>
          </div>
        </>
      )}
    </div>
  );
}
