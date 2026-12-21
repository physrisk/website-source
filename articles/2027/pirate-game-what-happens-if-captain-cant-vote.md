Title: Pirate game: What happens if captain can't vote?
Date: 2027-01-12 08:00
Author: Aleksejus Kononovicius
Tags: game theory
Slug: pirate-game-what-happens-if-captain-cant-vote
Status: draft
Image_url: uploads/2027/pirate-game-what-happens-if-captain-cant-vote.jpg

Remember a puzzle called "[Pirate
game]({filename}/articles/2014/pirate-game.md)" which we have discussed on
Physics of Risk long time ago? No? While do I remember the puzzle, it was
not on my mind until I got an email from the creators of the "[Play
pirates](https://playpirates.com/)" game. Besides being a social game played
by humans, it also changes game rules a bit. The captain only makes an
offer, they themselves do not cast a vote. Offer can be rejected only by
majority of pirates.

<!--more-->

## The original puzzle

Original puzzle concerns pirate captain and their four crew members. Captain
proposes a way to split a treasure of 100 coins, and then they all vote on
the proposal. If majority votes for the proposal (captain's vote breaks the
tie), then it is accepted and the game ends. If majority votes against the
proposal, then the current captain is executed and new captain is appointed
based on the predefined seniority. The question is - what the proposal
should be?

If we see this as a [game theory](/tag/game-theory/) problem, then the
solution is obvious. As all pirates would be assumed to be rational and
self-interested, their logic would go like this.

Let us say three previous captains (P1, P2 and P3) were executed, and P4 is
the current captain. P4 then can keep all the treasure to themselves,
because their vote breaks the tie. Thus P4 will vote against almost any
proposal P3 could make. Thus to stay alive P3 has to offer something to P5.
As P5 would otherwise get 0 coins, P3 will offer them 1 coin. As this offer
is better than they would otherwise get, they will accept and the split
would be `x-x-99-0-1` (here `x` means dead). So, if P2 wants to stay alive,
they should offer 0 coins to P3 (they are lost cause), and then something to
either P3 or P4. It is "cheaper" to offer 1 coin to P3 (as they otherwise
would get 0). So, P2 will win the vote with `x-99-0-1-0` proposal. And
finally, if P1 wans to stay alive, they should ignore P2 and offer something
to two of either P3, P4 or P5. It is cheapest to offer 1 coin for both P3
and P5 (as they both otherwise would get 0). Thus, P1 stays alive with
`98-0-1-0-1` proposal.

## Captain can't vote case

Let us reexamine the puzzle when the captain can't vote. Also, if P5 rejects
the final offer, then no coins are split. So, once again the start with the
simplest case of two pirates.

P4 will stay alive if they make `x-x-x-99-1` proposal. P5 will take this
proposal, because otherwise they end up with 0 coins. With this in mind, P3
can't buy P4 vote, but they can offer something better to P5. If P3 offer
`x-x-98-0-2`, then P5 will support them. Now P2 can't do anything about P3,
thus they need to buy P4 and P5. If P2 proposes `x-96-0-1-3` split, then P4
and P5 will vote in favor of such split. Finally, for P1 it is cheapest to
buy P3 and P4. Thus the logical initial proposal would be `97-0-1-2-0`,
which would be supported by P3 and P4 as they can't do any better.

## Conclusion

These are logical game theoretic conclusions, they will not necessarily work
when real people play the game. There are various types of personalities who
will react differently to various proposals - some will just look after
themselves, some will favor equal splits, some will gamble despite the logic
above. It would be interesting to see what happens with real people in such
game.
