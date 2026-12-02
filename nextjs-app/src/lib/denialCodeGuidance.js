// Topic-level guidance shown on each denial code page.
// Group names must match the "group" values in src/data/denial_codes.json.
// Keep this to what official sources support: no statistics, no promised outcomes.

export const GROUP_CODE_NOTE =
  "The two letters in front of a reason code are the group code. They generally show who is responsible for the adjusted amount: CO (contractual obligation) is an adjustment under the provider's agreement with the plan, PR (patient responsibility) is an amount assigned to you, OA is another type of adjustment, and PI is a reduction started by the payer. The same reason code can appear with different group codes, so read the two together.";

const GROUP_GUIDANCE = {
  "Your Share of the Cost": {
    heading: "How to check your share of the cost",
    intro:
      "These codes show the parts of a claim that your plan assigns to you: deductible, coinsurance and copay. They are usually correct, but they depend on your plan's record of what you have already paid this year.",
    points: [
      {
        title: "Compare the amount with your accumulator",
        body: "Your insurer's member portal shows how much of your deductible and out-of-pocket maximum you have met. Check that those figures agree with your EOBs, and ask for the claim to be reprocessed if they do not.",
      },
      {
        title: "Check how the claim was processed",
        body: "Cost sharing is usually higher out-of-network. If you used an in-network provider, confirm the claim was processed in-network.",
      },
    ],
    appeal:
      "If you think the amount is wrong, call member services with the claim number. If that does not resolve it, use the appeal process described in your EOB or plan documents.",
  },
  "Billing Errors and Missing Information": {
    heading: "How to handle a billing error or missing information",
    intro:
      "These codes mean the insurer could not process the claim as submitted because something on it was missing, inconsistent or late. They describe a problem with the claim, not a decision that your plan does not cover the care.",
    points: [
      {
        title: "Start with the provider's billing office",
        body: "Most of these problems are fixed when the provider corrects and resubmits the claim. Ask what was wrong, when the corrected claim will be sent, and for a reference number.",
      },
      {
        title: "Look for a remark code",
        body: "A remark code on the same line often says exactly what is missing or inconsistent.",
      },
      {
        title: "Ask what you owe in the meantime",
        body: "Before paying a bill for a claim that carries one of these codes, ask your insurer whether the amount is your responsibility.",
      },
    ],
    appeal:
      "If the provider resubmits and the insurer still denies the claim, the denial notice explains how to appeal and by when.",
  },
  "Eligibility and Other Insurance": {
    heading: "How to sort out eligibility and other insurance",
    intro:
      "These codes mean the insurer believes it is not responsible for the claim, either because of your coverage dates or enrollment, or because another insurer should pay first.",
    points: [
      {
        title: "Confirm your coverage dates and enrollment",
        body: "Ask the insurer for the effective and end dates it has on file and compare them with the date of service.",
      },
      {
        title: "Tell every insurer about your other coverage",
        body: "When more than one policy could apply, each insurer needs to know which pays first. Answer any questionnaire the insurer sends, and give the second insurer the first insurer's EOB.",
      },
    ],
    appeal:
      "If the insurer's records are wrong and it will not correct them, use the appeal process in your denial notice. For a job-based plan, your employer's benefits office can help with enrollment errors.",
  },
  "Coverage Limits and Medical Necessity": {
    heading: "How to respond to a coverage or medical necessity denial",
    intro:
      "These codes mean the insurer made a decision about coverage: the plan excludes or limits the service, or the insurer decided it was not medically necessary or appropriate.",
    points: [
      {
        title: "Get the reason and the criteria in writing",
        body: "Ask which plan provision or clinical policy the insurer relied on. You need that to answer it in an appeal.",
      },
      {
        title: "Ask your doctor for support",
        body: "For decisions about medical necessity, a letter from your treating physician and the relevant records are the core of an appeal.",
      },
      {
        title: "Know the two stages of appeal",
        body: "HealthCare.gov describes an internal appeal to the insurer, followed for certain denials by an external review carried out by an independent third party.",
      },
    ],
    appeal:
      "Use the deadline in your denial notice. If the care is urgent, ask about expedited review.",
  },
  "Authorization, Referrals and Network": {
    heading: "How to handle an authorization, referral or network denial",
    intro:
      "These codes mean a plan requirement was not met before the service: prior authorization, a referral, or use of a network provider.",
    points: [
      {
        title: "Find out what was on file",
        body: "Ask the provider for any authorization or referral number and whether it was on the claim. Ask the insurer what it has on record.",
      },
      {
        title: "Check whether surprise-billing protections apply",
        body: "For emergency care, and for care related to a visit to an in-network hospital or surgery center, the No Surprises Act can limit what you owe when a provider was out-of-network.",
      },
    ],
    appeal:
      "If the requirement was met, or could not reasonably have been met, appeal by the deadline in your denial notice and include the records that show it.",
  },
  "Payment Rules and Bundling": {
    heading: "How to read a payment-rule adjustment",
    intro:
      "These codes describe how the insurer calculated payment under its rules and its contract with the provider: allowed amounts, bundling, multiple-procedure reductions and similar adjustments. Many of them do not change what you owe.",
    points: [
      {
        title: "Look at patient responsibility first",
        body: "The patient responsibility line on the EOB, not the size of the adjustment, shows what the plan says you owe.",
      },
      {
        title: "Compare the provider's bill with the EOB",
        body: "If the provider bills you more than the EOB's patient responsibility, ask both the provider and the insurer to explain the difference before you pay.",
      },
    ],
    appeal:
      "If a payment rule was applied to a service that was separate and distinct, the provider can ask the insurer to reconsider with documentation.",
  },
  "Remark Codes": {
    heading: "How to use a remark code",
    intro:
      "Remark codes add detail to an adjustment code on the same claim. They explain why a payment was changed, what information is needed, or what rights you have. Remarks that begin with the word Alert are informational.",
    points: [
      {
        title: "Read it with the adjustment code",
        body: "The adjustment code shows the dollar effect, and the remark gives the reason behind it. Resolving the issue means dealing with the adjustment, using the remark as a guide.",
      },
      {
        title: "Act on requests for information",
        body: "Some remark codes mean the insurer is waiting for records or answers from you or the provider. Find out who needs to respond and by when.",
      },
    ],
    appeal:
      "If the remark points to a denial you disagree with, appeal the underlying decision using the instructions in your notice.",
  },
};

export function getDenialGuidance(group) {
  return GROUP_GUIDANCE[group] || null;
}
