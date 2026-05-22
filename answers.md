How to run: Give the exact command(s) or steps to run your project on a fresh machine. If anything needs installing, list it. If you've deployed it, include the URL.

     I have made project in just HTML , CSS and JS , there is no need of special dependencies to install just clone the repositry and open index.html file in your browser or install live server extension in your VS code and open vs code in folder of project then open Index.html in your vs code click on Go live server and file will open 

Stack & design choices: Why did you pick this frontend stack for this task? Then walk us through 2 specific visual or interaction decisions you made — not "I used blue," but something like "I made the timer take 60% of the viewport because…" or "I picked a grid over a list because…" Point to the part of the app each decision affects.
    I don't take design serious because yesterday was my final paper and i just focus on developing and i use design sugges by stictich AI. I use black color with no consideration of HCI i just chosse it because a large number of people use dark mode for their apps

Responsive & accessibility: How does your app behave on a 360px-wide phone vs. a 1440px laptop? What's one accessibility consideration you handled (keyboard nav, focus states, color contrast, screen reader labels, anything specific)? What's one you knowingly skipped and why?

    On a 360px-wide phone, the app reduces padding, button sizes, text sizes, and habit row spacing so the layout stays usable on a small screen. The 7-day tracking grid does not try to squeeze everything into unreadable columns; instead, the main content stays compact and the grid can scroll horizontally, which keeps each checkbox large enough to tap. On a 1440px laptop, the layout uses wider spacing and larger section padding, and the full weekly grid is much easier to view at once without needing horizontal scrolling.

    One accessibility detail I handled was keyboard-friendly interaction with visible focus states. The form uses native input and button elements, the week navigation uses real buttons, and the checkboxes are native checkbox inputs, so users can tab through controls and still see clear focus styling. One thing I knowingly skipped was adding stronger screen-reader labeling for every action, especially the icon-only add and delete buttons and the habit checkboxes. I skipped that because I prioritized getting the core habit-tracking flow working first, but it is the first accessibility improvement I would make next.

AI usage: List every place you used AI (which tool, what you asked, what it gave you). For at least one of these, describe something you changed about the AI output and why. Be specific — "I tweaked the styling" is not an answer; "the AI gave me a grid with fixed columns and I switched it to auto-fit minmax so the cards reflow on narrow screens" is.
   
    I use codex in my project development throught my project. I almost write HTMl by myself but in In css i use codex to find color codes. I don't add root color by melf i just give image to codex as saying set this color for --color-bg and it write codes further i found multiple error when i wase writing media quries screen was not setting best i use codex to find exact size which was better also i use codex in Js writing almost 50 % code is written by AI  and solved by AI because I facing a lot of error i use to remove errors 


Honest gap: What's one thing in your submission that isn't polished enough, and what would you do to fix it with another day?
 
    -UI is not best it can improve more
    -when i add a habit althought it is working fine but a error shows in console 
