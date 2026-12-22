// Settings for the standalone essay study. Edit this file only; index.html needs no changes.
// DataPipe (https://pipe.jspsych.org) stores each finished session as one JSON file in INAB's Google Drive (OSF closed to new DataPipe experiments on 2026-11-16) and hands out the balanced condition counter.
// Leave DATAPIPE_EXPERIMENT_ID empty until data collection is approved to start (see README.md):
// with an empty ID nothing is sent anywhere, assignment is random, and the participant is offered a download of their own responses.
window.STUDY_CONFIG = {
  DATAPIPE_EXPERIMENT_ID: "EELT3wbnkepc",
  DATAPIPE_URL: "https://pipe.jspsych.org/api/data/",
  DATAPIPE_CONDITION_URL: "https://pipe.jspsych.org/api/condition/",
  DATAPIPE_N_CONDITIONS: 48,               // must equal "number of conditions" of this experiment in the DataPipe dashboard (16 essay lists x 3 condition offsets)
  ASSIGN_TIMEOUT_MS: 4000,                 // wait for the condition counter; on timeout or error the page falls back to random assignment
  DEFAULT_SOURCE: "lab_network",          // overridden by ?source=xxx in the link (letters, digits, - and _ only); Prolific links (?PROLIFIC_PID=...) set source = "prolific"
  RESEARCHER_CONTACT: "info@inablab.org",
  WITHDRAWAL_DATE: "1 February 2027",
  PROLIFIC_COMPLETION_CODE: "",            // from the Prolific study page; shown on the last screen with a "Return to Prolific" button for Prolific sessions
  PAYMENT_TEXT: "You will be paid £3 through Prolific.", // used on the welcome and consent screens of Prolific sessions instead of "unpaid"
  PROLIFIC_RETURN_URL: "https://app.prolific.com/submissions/complete?cc=",
  PREVIEW_PROLIFIC_WORDING: false,         // true only in the review draft: shows the paid wording and the completion block without a Prolific ID
  DURATION_TEXT: "about 25 minutes", // shown on the welcome and consent screens; set from the pilot median time (estimate: about 26 minutes with two screens per trial, Amendment B)
  SHARE_TEXT: "What kind of grader are you? 25 minutes, 6 short essays.", // text of the share button (not shown to Prolific sessions; must not mention the AI or the aim)
  SAVE_RETRIES: 3,                         // retries after the first attempt
  SAVE_BACKOFF_MS: 1000                    // wait before retry n = backoff * 2^(n-1)
};
