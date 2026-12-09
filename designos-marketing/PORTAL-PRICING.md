# Automatic portal reveal into pricing

The depth corridor remains scroll-driven until 64% progress. At that point a 1.15-second timed opening runs independently of further scroll input. The actual pricing section sits behind the circular opening, with its content already visible as the circle expands. The effect contains no duplicate pricing markup.

During opening the corridor viewport stays fixed. On completion, the pricing section returns to its original document position and the page aligns to the same pricing view instantly, avoiding a second scroll or a blank transition. Existing pricing handlers are retained. Reduced motion uses normal document flow; the global motion-pause control skips the timed effect. Returning to the earlier corridor can rearm it.

Browser verification: scrolled once to trigger, then stopped; the opening completed and pricing was visible at viewport top without further scrolling. Exactly one pricing section remained, restored under main. Yearly billing changed prices to $9/$18 and Monthly was restored. No console errors. Syntax check passed. No push/deployment.

## Reversible playback and automatic continuation

Once corridor progress reaches 56% (the chat is transparent), a 1.5-second autonomous depth movement continues into the 1.15-second opening. No further scrolling is required. Scrolling upward at the start of pricing reverses the opening, then eases backward into the corridor and restores the chat. Wheel, upward keyboard navigation, and upward scroll detection are supported. The actual pricing DOM is moved and restored in both directions, preserving controls.

Explicit anchor navigation bypasses/cancels the transition so jumps to FAQ or pricing are not intercepted. FAQ is now a centered single-column layout on all three homepage versions, with heading/subtext above an 800px question list.

Verified in browser: forward completion after one scroll; reverse completion after upward scroll with chat opacity 1 and journey restored to 38%; pricing restored under main; FAQ navigation lands correctly and layout is centered; no console errors. Syntax passed. Nothing pushed.
