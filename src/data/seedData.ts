import type { AppData } from '../types';

export const SEED_DATA: AppData = {
  config: {
    rules: [
      "Write the full conditional plan before any trade: entry, size, stop, TP, expected P&L",
      "Size at the midpoint of your considered range — never the floor",
      "Trail the stop behind the move at a distance — not just above entry",
      "Ask: if P&L were flat right now, would I take this trade at this size?",
      "Cutting a position is not abandoning a thesis. Cut, wait, re-enter.",
      "Client orders: received → written → entered → confirmed. No assumptions on level.",
      "In a prop seat, correct analysis at wrong size is not a partial success.",
      "A feeling is not a thesis change. The only valid exits are stop hit or thesis changed."
    ],
    sizing: [
      { conviction: "3/5", size: "1–2mio — probe only" },
      { conviction: "4/5", size: "3–5mio" },
      { conviction: "5/5", size: "Full size, trailing stop mandatory" }
    ],
    patterns: [
      "Undersizing vs conviction",
      "Loss aversion / reactive exits",
      "Impatience / early TP",
      "Operational / flow management errors",
      "Low-conviction unplanned trades",
      "FOMO / chasing entries",
      "Thesis rigidity / macro blindness",
      "Unplanned averaging down",
      "Revenge / whipsaw trading",
      "Daily P&L anchoring"
    ]
  },
  sessions: [
    { id: "S1", date: "2024-04-24", title: "First session back. FOMO entries, loss aversion exits.", journal: "First session back. FOMO entries, loss aversion exits.", pnl: 0, tags: [], failureModes: ["FOMO / chasing entries", "Loss aversion / reactive exits"], conviction: 3 },
    { id: "S2", date: "2024-04-28", title: "Missed 61.00 breakout. Left >$30k on table.", journal: "Missed 61.00 breakout. Left >$30k on table.", pnl: 0, tags: [], failureModes: ["Undersizing vs conviction"], conviction: 3 },
    { id: "S3", date: "2024-04-29", title: "First use of conditional plan. Small end-of-day loss.", journal: "First use of conditional plan. Small end-of-day loss.", pnl: 0, tags: [], failureModes: [], conviction: 3 },
    { id: "S4", date: "2024-04-30", title: "Best first half. Thesis anchoring in second half.", journal: "Best first half. Thesis anchoring in second half.", pnl: 0, tags: [], failureModes: ["Thesis rigidity / macro blindness"], conviction: 3 },
    { id: "S5", date: "2024-05-18", title: "First day back from reservist. Whipsawed.", journal: "First day back from reservist. Whipsawed.", pnl: 0, tags: [], failureModes: ["Revenge / whipsaw trading"], conviction: 3 },
    { id: "S6", date: "2024-05-19", title: "Best entry (day low). Impatient exit.", journal: "Best entry (day low). Impatient exit.", pnl: 0, tags: [], failureModes: ["Impatience / early TP", "Undersizing vs conviction"], conviction: 3 },
    { id: "S7", date: "2024-05-20", title: "Correct USDIDR setup. Overrode written TP.", journal: "Correct USDIDR setup. Overrode written TP.", pnl: 0, tags: [], failureModes: ["Impatience / early TP"], conviction: 3 },
    { id: "S8", date: "2024-05-21", title: "Worst day. Missed client order. Intervention flow.", journal: "Worst day. Missed client order. Intervention flow.", pnl: 0, tags: [], failureModes: ["Operational / flow management errors"], conviction: 3 },
    { id: "S9", date: "2024-05-22", title: "Best balanced session. Trailing stop misapplied.", journal: "Best balanced session. Trailing stop misapplied.", pnl: 0, tags: [], failureModes: ["Undersizing vs conviction"], conviction: 3 },
    { id: "S10", date: "2024-05-26", title: "-$40k day. Flow loss + undersized correct flip.", journal: "-$40k day. Flow loss + undersized correct flip.", pnl: -40000, tags: [], failureModes: ["Undersizing vs conviction", "Loss aversion / reactive exits", "Operational / flow management errors"], conviction: 3 },
    { id: "S11", date: "2024-05-27", title: "Quiet day +$7k. Prop seat insight.", journal: "Quiet day +$7k. Prop seat insight.", pnl: 7000, tags: [], failureModes: [], conviction: 3 },
    { id: "S12", date: "2024-05-29", title: "Best two-day period. +$40k. Scaled exits.", journal: "Best two-day period. +$40k. Scaled exits.", pnl: 40000, tags: [], failureModes: [], conviction: 4 },
    { id: "S13", date: "2024-05-30", title: "Month-end flow. 40% capture. Undersized own book.", journal: "Month-end flow. 40% capture. Undersized own book.", pnl: 0, tags: [], failureModes: ["Undersizing vs conviction"], conviction: 3 },
    { id: "S14", date: "2024-06-02", title: "USDIDR Early Exit + USDPHP Overnight", journal: "USDIDR Early Exit + USDPHP Overnight", pnl: 0, tags: [], failureModes: ["Loss aversion / reactive exits"], conviction: 3 },
    { id: "S15", date: "2024-06-03", title: "Written Plan Existed. Not Followed. Pair Hit Target.", journal: "Written Plan Existed. Not Followed. Pair Hit Target.", pnl: 0, tags: [], failureModes: ["Low-conviction unplanned trades"], conviction: 3 },
    { id: "S16", date: "2024-06-04", title: "Stop Honoured. Curve Paying. Process Improving.", journal: "Stop Honoured. Curve Paying. Process Improving.", pnl: 0, tags: [], failureModes: [], conviction: 3 },
    { id: "S17", date: "2024-06-08", title: "+20k. USDJPY Held Through NFP. Pre-Acceptance Working.", journal: "+20k. USDJPY Held Through NFP. Pre-Acceptance Working.", pnl: 20000, tags: [], failureModes: [], conviction: 4 },
    { id: "S18", date: "2024-06-09", title: "Best USDPHP Execution. USDJPY CPI Decision.", journal: "Best USDPHP Execution. USDJPY CPI Decision.", pnl: 0, tags: [], failureModes: [], conviction: 3 },
    { id: "S19", date: "2024-06-10", title: "USDJPY Stop Taken Cleanly. USDPHP Reactive Cut.", journal: "USDJPY Stop Taken Cleanly. USDPHP Reactive Cut.", pnl: 0, tags: [], failureModes: ["Loss aversion / reactive exits"], conviction: 3 },
    { id: "S20", date: "2024-06-11", title: "2am TP Override. Intraday Holding Discipline Strong.", journal: "2am TP Override. Intraday Holding Discipline Strong.", pnl: 0, tags: [], failureModes: ["Undersizing vs conviction"], conviction: 3 },
    { id: "S21", date: "2024-06-12", title: "Holiday Session. Missed USDPHP Move. Trading Style Discussion.", journal: "Holiday Session. Missed USDPHP Move. Trading Style Discussion.", pnl: 0, tags: [], failureModes: [], conviction: 3 },
    { id: "S22", date: "2024-06-15", title: "eNDF Coverage. USDPHP Caught Bottom. Missed Flip Short.", journal: "eNDF Coverage. USDPHP Caught Bottom. Missed Flip Short.", pnl: 0, tags: [], failureModes: ["Undersizing vs conviction"], conviction: 3 },
    { id: "S23", date: "2024-06-16", title: "Wrong Fade. No Stop. 2mio Long Into FED Tomorrow.", journal: "Wrong Fade. No Stop. 2mio Long Into FED Tomorrow.", pnl: 0, tags: [], failureModes: ["Low-conviction unplanned trades"], conviction: 3 },
    { id: "S24", date: "2024-06-17", title: "OCO Cancelled Before Resolution. Most Severe Override Yet.", journal: "OCO Cancelled Before Resolution. Most Severe Override Yet.", pnl: 0, tags: [], failureModes: ["Loss aversion / reactive exits"], conviction: 3 },
    { id: "S25", date: "2024-06-18", title: "Micromanaged Working Plan 2nd Day Running. USDCNH Flow.", journal: "Micromanaged Working Plan 2nd Day Running. USDCNH Flow.", pnl: 0, tags: [], failureModes: ["Undersizing vs conviction"], conviction: 3 },
    { id: "S26", date: "2024-06-22", title: "3.3bn Flow Managed. No Override. Undersizing in Hedge Context.", journal: "3.3bn Flow Managed. No Override. Undersizing in Hedge Context.", pnl: 0, tags: [], failureModes: ["Undersizing vs conviction"], conviction: 3 },
    { id: "S27", date: "2024-06-23", title: "USDCNH Hold Generalizes. $80k Client Deal. Named Setup Identified.", journal: "USDCNH Hold Generalizes. $80k Client Deal. Named Setup Identified.", pnl: 0, tags: [], failureModes: [], conviction: 4 },
    { id: "S28", date: "2024-06-25", title: "Precise Self-Diagnosis on Stops. Curve Gap. Senior Client Flow.", journal: "Precise Self-Diagnosis on Stops. Curve Gap. Senior Client Flow.", pnl: 0, tags: [], failureModes: [], conviction: 3 },
    { id: "S29", date: "2024-07-07", title: "+10k From -3k on USDKRW. Two Distinct Early-Exit Mechanisms.", journal: "+10k From -3k on USDKRW. Two Distinct Early-Exit Mechanisms.", pnl: 10000, tags: [], failureModes: ["Undersizing vs conviction"], conviction: 3 },
    { id: "S30", date: "2024-07-10", title: "$300k YTD Milestone. Career Conversation. Root Cause Named.", journal: "$300k YTD Milestone. Career Conversation. Root Cause Named.", pnl: 0, tags: [], failureModes: [], conviction: 3 },
    { id: "S31", date: "2026-08-14", title: "Out Half the Day. Missed the Late USD Break. PHP Price Action Confounding.", journal: "Out of the office for half the day, so limited trading. Had been positioned for short USD buyers all week, but that thesis didn't play out until very late Friday, on the back of US retail sales data. By the time it hit, I had no position left in my own currencies — PHP and THB, the ones I usually look after. Price action was hard to read, especially in PHP: USD/SGD came down all the way to 1.2770, while USD/PHP moved higher against the broader DXY move. Need to reassess next week and figure out why the divergence happened.", pnl: 0, tags: ["USD", "PHP", "THB", "SGD", "DXY", "retail sales"], failureModes: ["Thesis rigidity / macro blindness"], conviction: 2 }
  ],
  insights: [
    {
      id: "i1",
      date: "2024-05-27",
      content: "This is an 80% prop seat. There is no franchise flow to buffer the budget. Correct analysis at wrong size is not a partial success — it is a failure to do the job."
    }
  ],
  macro: []
};
