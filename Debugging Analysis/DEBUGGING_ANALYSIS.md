## First Screenshot.

- I put a watch on current state and waiting next viraible.

CurrentState: Tracks the position or present state of the script when 
play or during interactions.

waitingNext: Check for when user should press next on the script. it 
turns to true is this condition is met during the script.

- during a yes or no part of the script
current states, stays at the stage of the yes or no answer requirement
which then chages to another state when an answer is given.

waiting state remains at false, because there is no wait for next button.
## Second Screenshot.

- Current state remains on start, while waiting next changes to true.

when the script starts, current state remain on start, becuase nothing 
has been doneyet in the script.

WaitingNext changes to True, because there is a wait for user to press
next for the next script to run.

- when next is clicked.
when the user finally clicks yes, the current state changes to glowing 
path which is the next script that should run after the start.

waitingNext turns false 

## thrid breakpoint

- current state returns to start and waitnext returns to false.

when the restart button is pressed, the current state returns to the 
scripts beginning.

the waiting next also return to the initial value before the script 
started.

Honestly, I didn't know what i was doing here, but i will try my best to
learn it well.