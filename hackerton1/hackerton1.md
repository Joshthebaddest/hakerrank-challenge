## Problem Interpretation
This problem is about simulating a race between two brothers, Beck and Romeo, on a straight track that is 6,000 meters long.   
The track is divided into 1,001 checkpoints, each spaced 6 meters apart, starting from checkpoint 0 to 1000.

Here’s how the race is set up:
- Beck starts at checkpoint i, where i must be greater than 0.
- Romeo starts ahead of Beck, at checkpoint j, where j must be greater than i.
- Both start running at the same time.
- Beck is faster — for every distance Romeo runs, Beck covers twice that distance in the same time.
- The race ends when either runner reaches or passes the last checkpoint (checkpoint 1000).
- If both reach the end at the same time, it’s a Draw.
- Otherwise, the first person to reach the final checkpoint wins.


To simulate the race:
- We calculate how far each person moves in every step of the race.
- Since the track has 1,001 checkpoints over 6,000 meters, each checkpoint is 6 meters apart.
- We calculate how much progress each runner makes in each time step using formulas based on their speed:
> Romeo's movement per step: ((1 / 6000) * 1001) + 1 checkpoints.  
> Beck's movement per step (twice as fast): ((2 / 6000) * 1001) + 1 checkpoints.  

These formulas are used to simulate each "moment" in the race, where both runners move forward based on their speed.

## Functions Overview
1. `startRace(beckStart, romeoStart)`  
Simulates a race between Beck and Romeo starting at checkpoints beckStart and romeoStart respectively. Returns:  
> 0 -> Draw  
> 1 -> Beck wins  
> 2 -> Romeo wins 
   
Validates that:   
> beckStart > 0  
> romeoStart > beckStart
  
If invalid, it throws an error.  

2. `findWinner(beckStart, romeoStart)`  
Wrapper function that prints the result of the race:   
> "beck" if Beck wins   
> "romeo" if Romeo wins  
> "Draw" if it's a tie  

3. `findCorrectCheckPoint(beckStart)`  
Given a starting checkpoint beckStart for Beck, this function finds the minimum romeoStart > beckStart such that Romeo wins the race.  
Prints:  
> "Minimum checkpoint J where Romeo wins: <romeoStart>" if found  
> "Minimum checkpoint J: unavailable (Romeo cannot win from any position)" if Romeo cannot win even with a head start.

## Example Usage
copy and paste the follow code at the end of the script to test:

> `findWinner(10, 114);` //should return "beck"  
> `findWinner(100, 214);` //should return "romeo"  
> `findMinimumRomeoCheckpoint(1000);` //sould return "Minimum checkpoint J: unavailable (Romeo cannot win from any position)"  
> `findMinimumRomeoCheckpoint(100);` //sould return "Minimum checkpoint J where Romeo wins: 214"  