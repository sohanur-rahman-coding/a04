1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?
   = getElementById selects one element using its unique id.
   getElementsByClassName selects all elements with the same class name.
   querySelector uses a CSS selector like (id,class). it select just same selectors 1st item.
   querySelectorAll also uses a CSS selector. it select same selectors all item.
   querySelectorAll and querySelector those two returns node list and previous two returns html collections.

2. How do you create and insert a new element into the DOM?
   = To create element use document.createElement(), then insert it use appendChild() or append().
3. What is Event Bubbling? And how does it work?
   = Event bubbling is when an event starts on a clicked element and then moves up to its parent elements.
   . if you click a button inside a div, the event first triggers on the button, then the div, then the body.
4. What is Event Delegation in JavaScript? Why is it useful?
   = Event Delegation is adding one event listener to a parent element to handle events for its child elements, which reduces code.

5. What is the difference between preventDefault() and stopPropagation() methods?
   = stopPropagation() stops the event from bubbling up to parent elements.
